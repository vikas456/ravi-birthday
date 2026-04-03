import React from 'react';
import CardFront from './CardFront';
import CardInsideLeft from './CardInsideLeft';
import CardInsideRight from './CardInsideRight';
import './BirthdayCard.css';

export default function BirthdayCard({ isOpen, onToggle }) {
  return (
    <div
      className={`birthday-card-scene ${isOpen ? 'is-open' : ''}`}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onToggle()}
      aria-label={isOpen ? 'Close birthday card' : 'Open birthday card'}
    >
      {/* The 3-D flip container */}
      <div className="card-flipper">

        {/* ── FRONT ── */}
        <CardFront />

        {/* ── INSIDE (back of flip) ── */}
        <div className="card-face card-back">
          <CardInsideLeft />
          <CardInsideRight />
        </div>

      </div>
    </div>
  );
}
