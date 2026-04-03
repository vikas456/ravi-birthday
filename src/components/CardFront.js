import React from 'react';
import Cake from './Cake';

export default function CardFront() {
  return (
    <div className="card-face card-front">
      <svg
        viewBox="0 0 310 380"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {/* Decorative cross-hair accents */}
        <line x1="155" y1="28" x2="155" y2="46" stroke="#d8cfc0" strokeWidth="0.5" />
        <line x1="155" y1="334" x2="155" y2="352" stroke="#d8cfc0" strokeWidth="0.5" />
        <line x1="28" y1="190" x2="46" y2="190" stroke="#d8cfc0" strokeWidth="0.5" />
        <line x1="264" y1="190" x2="282" y2="190" stroke="#d8cfc0" strokeWidth="0.5" />

        {/* Title */}
        <text
          x="155" y="148"
          fontFamily="'Libre Baskerville', serif"
          fontSize="12"
          fill="#9a8870"
          textAnchor="middle"
          letterSpacing="5"
          fontStyle="italic"
        >
          happy birthday
        </text>

        {/* Name */}
        <text
          x="155" y="198"
          fontFamily="'Libre Baskerville', serif"
          fontSize="54"
          fill="#2a1e10"
          textAnchor="middle"
        >
          Ravi
        </text>

        {/* Gold rule */}
        <line x1="80" y1="212" x2="230" y2="212" stroke="#c8a840" strokeWidth="0.5" />

        {/* Cake */}
        <Cake />
      </svg>
    </div>
  );
}
