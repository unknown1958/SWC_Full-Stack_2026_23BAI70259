import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Carousel.css';

const SLIDES = [
  { id: 1, color: '#7c6af7', label: 'Mountain Peaks', emoji: '🏔️', sub: 'Explore alpine trails' },
  { id: 2, color: '#f7c26a', label: 'Desert Sunset', emoji: '🌅', sub: 'Golden hour magic' },
  { id: 3, color: '#6af7a8', label: 'Ocean Depths', emoji: '🌊', sub: 'Dive into the blue' },
  { id: 4, color: '#f76a6a', label: 'City Lights', emoji: '🌆', sub: 'Urban exploration' },
  { id: 5, color: '#6aaff7', label: 'Arctic Ice', emoji: '❄️', sub: 'Frozen wilderness' },
];

const INTERVAL = 3000;

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const next = useCallback(() => setCurrent(c => (c + 1) % SLIDES.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(next, INTERVAL);
    }
    return () => clearInterval(timerRef.current);
  }, [paused, next]);

  return (
    <div className="car-wrap">
      <h1 className="car-title">Image Carousel</h1>

      <div
        className="car-stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="car-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {SLIDES.map(slide => (
            <div
              key={slide.id}
              className="car-slide"
              style={{ background: `linear-gradient(135deg, ${slide.color}22 0%, ${slide.color}44 100%)` }}
            >
              <div className="car-slide-inner">
                <div className="car-emoji" style={{ color: slide.color }}>{slide.emoji}</div>
                <h2 className="car-slide-label">{slide.label}</h2>
                <p className="car-slide-sub">{slide.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="car-btn car-prev" onClick={prev}>‹</button>
        <button className="car-btn car-next" onClick={next}>›</button>

        {paused && <div className="car-paused">⏸ Paused</div>}
      </div>

      <div className="car-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`car-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      <div className="car-counter">
        {current + 1} / {SLIDES.length}
      </div>
    </div>
  );
}
