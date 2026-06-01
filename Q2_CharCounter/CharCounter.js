import React, { useState } from 'react';
import './CharCounter.css';

const MAX = 200;

export default function CharCounter() {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const remaining = MAX - text.length;
  const pct = (text.length / MAX) * 100;

  const statusClass =
    pct >= 100 ? 'at-limit' :
    pct >= 90 ? 'danger' :
    pct >= 80 ? 'warning' : '';

  const handleChange = (e) => {
    if (e.target.value.length <= MAX) {
      setText(e.target.value);
    }
  };

  const handleSubmit = () => {
    if (!text.trim()) return;
    setSubmitted(text);
    setText('');
  };

  return (
    <div className="cc-wrap">
      <header className="cc-header">
        <h1>Post Something</h1>
        <p>Share your thoughts with the world</p>
      </header>

      {submitted && (
        <div className="cc-success">
          <span className="cc-success-icon">✓</span>
          <div>
            <div className="cc-success-title">Posted!</div>
            <div className="cc-success-text">"{submitted}"</div>
          </div>
          <button className="cc-dismiss" onClick={() => setSubmitted(null)}>✕</button>
        </div>
      )}

      <div className={`cc-box ${statusClass}`}>
        <textarea
          className="cc-textarea"
          placeholder="What's on your mind?"
          value={text}
          onChange={handleChange}
          rows={5}
        />

        <div className="cc-footer">
          <div className="cc-progress-wrap">
            <div className="cc-progress-bar">
              <div
                className={`cc-progress-fill ${statusClass}`}
                style={{ width: `${Math.min(pct, 100)}%` }}
              />
            </div>
            <span className={`cc-count ${statusClass}`}>
              {remaining}
            </span>
          </div>

          <button
            className="cc-submit"
            onClick={handleSubmit}
            disabled={!text.trim() || pct > 100}
          >
            Post
          </button>
        </div>
      </div>

      {pct >= 90 && pct < 100 && (
        <p className="cc-warning-msg">⚠ Almost at the limit!</p>
      )}
      {pct >= 100 && (
        <p className="cc-error-msg">✕ Character limit reached</p>
      )}
    </div>
  );
}
