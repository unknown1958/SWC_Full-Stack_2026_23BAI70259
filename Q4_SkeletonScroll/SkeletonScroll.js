import React, { useState, useEffect, useRef } from 'react';
import './SkeletonScroll.css';

const BATCH = 8;

function SkeletonCard() {
  return (
    <div className="sk-card sk-loading">
      <div className="sk-avatar sk-pulse" />
      <div className="sk-body">
        <div className="sk-line sk-pulse" style={{ width: '60%' }} />
        <div className="sk-line sk-pulse" style={{ width: '90%' }} />
        <div className="sk-line sk-pulse" style={{ width: '40%' }} />
      </div>
    </div>
  );
}

function RealCard({ item }) {
  return (
    <div className="sk-card sk-real">
      <div className="sk-avatar-real" style={{ background: item.color }}>
        {item.initials}
      </div>
      <div className="sk-body">
        <div className="sk-name">{item.name}</div>
        <div className="sk-desc">{item.desc}</div>
        <div className="sk-meta">{item.time} · {item.tag}</div>
      </div>
    </div>
  );
}

function makeItem(i) {
  const names = ['Alex Kim', 'Sam Rivera', 'Jordan Lee', 'Casey Park', 'Morgan Chen', 'Taylor Wu', 'Riley Zhao', 'Quinn Patel'];
  const colors = ['#7c6af7', '#f7c26a', '#6af7a8', '#f76a6a', '#6aaff7', '#c26af7', '#f76ac2', '#6af7f7'];
  const tags = ['Design', 'Engineering', 'Product', 'Marketing', 'Data'];
  const descs = [
    'Updated the dashboard layout with new KPI cards.',
    'Fixed a critical authentication bug in production.',
    'Launched the Q2 campaign assets on schedule.',
    'Analyzed user retention data for the past month.',
    'Reviewed and merged 12 pull requests today.',
  ];
  const idx = i % names.length;
  return {
    id: i,
    name: names[idx],
    initials: names[idx].split(' ').map(n => n[0]).join(''),
    color: colors[idx],
    desc: descs[i % descs.length],
    time: `${Math.floor(Math.random() * 12) + 1}h ago`,
    tag: tags[i % tags.length],
  };
}

export default function SkeletonScroll() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);

  const loadMore = () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setTimeout(() => {
      const newItems = Array.from({ length: BATCH }, (_, i) => makeItem(page * BATCH + i));
      setItems(prev => [...prev, ...newItems]);
      setPage(p => p + 1);
      setLoading(false);
      if ((page + 1) * BATCH >= 40) setHasMore(false);
    }, 1200);
  };

  useEffect(() => { loadMore(); }, []); // eslint-disable-line

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) loadMore();
    }, { threshold: 0.1 });
    if (sentinelRef.current) obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, [loading, hasMore, page]); // eslint-disable-line

  return (
    <div className="sk-wrap">
      <h1 className="sk-title">Infinite Scroll Feed</h1>
      <p className="sk-sub">Scroll down to load more items</p>

      <div className="sk-feed">
        {items.map(item => <RealCard key={item.id} item={item} />)}
        {loading && Array.from({ length: BATCH }).map((_, i) => <SkeletonCard key={`sk-${i}`} />)}
        {!hasMore && (
          <div className="sk-end">✓ All caught up!</div>
        )}
        <div ref={sentinelRef} style={{ height: 1 }} />
      </div>
    </div>
  );
}
