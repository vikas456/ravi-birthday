import React from 'react';

export default function Cake() {
  return (
    <g>
      {/* Tier 3 — base */}
      <rect x="129" y="290" width="52" height="15" rx="1" fill="#ede8e0" stroke="#c0b8a8" strokeWidth="0.5" />
      {/* Tier 2 */}
      <rect x="135" y="277" width="40" height="15" rx="1" fill="#e8e2d8" stroke="#c0b8a8" strokeWidth="0.5" />
      {/* Tier 1 — top */}
      <rect x="141" y="266" width="28" height="13" rx="1" fill="#e2dbd0" stroke="#c0b8a8" strokeWidth="0.5" />
      {/* Frosting waves */}
      <path d="M129 290 Q143 286 155 290 Q167 286 181 290" fill="none" stroke="#c0b8a8" strokeWidth="0.6" />
      <path d="M135 277 Q147 273 155 277 Q163 273 175 277" fill="none" stroke="#c0b8a8" strokeWidth="0.6" />
      {/* "30" as candle */}
      <text
        x="155"
        y="263"
        fontFamily="'Libre Baskerville', serif"
        fontSize="22"
        fill="#c8a840"
        textAnchor="middle"
        fontWeight="400"
      >
        30
      </text>
      {/* Flame — centered over "30", flickers via CSS */}
      <g className="flame">
        <ellipse cx="155" cy="234" rx="4" ry="5.5" fill="#e8c030" opacity="0.85" />
        <ellipse cx="155" cy="232" rx="2.2" ry="3" fill="#fff8c0" opacity="0.8" />
      </g>
    </g>
  );
}
