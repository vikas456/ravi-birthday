import React from 'react';
import Fireworks from './Fireworks';
import Dancers from './Dancers';

export default function CardInsideLeft() {
  return (
    <div className="card-inside-left">
      <svg
        viewBox="0 0 180 380"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {/* Fireworks / sparkle burst at top */}
        <Fireworks />

        {/* Dancers */}
        <Dancers />

        {/* Caption beneath dancers */}
        <text
          x="90"
          y="358"
          fontFamily="'Libre Baskerville', serif"
          fontSize="9"
          fontStyle="italic"
          fill="#b0a090"
          textAnchor="middle"
        >
          my attempt at computer generating west coast swing
        </text>
      </svg>
    </div>
  );
}
