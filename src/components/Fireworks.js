import React from 'react';
import './Fireworks.css';

const bursts = [
  { cx: 52, cy: 18, color: '#c8a840', satellites: [{ dx: -7, dy: -7 }, { dx: 8, dy: -8 }, { dx: -9, dy: 2 }] },
  { cx: 136, cy: 16, color: '#c8a840', satellites: [{ dx: -8, dy: -8 }, { dx: 8, dy: -7 }, { dx: 10, dy: 3 }] },
  { cx: 90, cy: 14, color: '#c8a840', satellites: [{ dx: -7, dy: -6 }, { dx: 7, dy: -6 }] },
  { cx: 16, cy: 48, color: '#c0b8a8', satellites: [{ dx: -6, dy: -5 }, { dx: 6, dy: -6 }] },
  { cx: 164, cy: 46, color: '#c0b8a8', satellites: [{ dx: -5, dy: -6 }, { dx: 7, dy: -5 }] },
];

export default function Fireworks() {
  return (
    <g className="fireworks">
      {/* Radial lines from center */}
      <line x1="90" y1="62" x2="52" y2="18" stroke="#c8a840" strokeWidth="0.5" opacity="0.55" />
      <line x1="90" y1="62" x2="136" y2="16" stroke="#c8a840" strokeWidth="0.5" opacity="0.5" />
      <line x1="90" y1="62" x2="16" y2="48" stroke="#c0b8a8" strokeWidth="0.5" opacity="0.45" />
      <line x1="90" y1="62" x2="164" y2="46" stroke="#c0b8a8" strokeWidth="0.5" opacity="0.45" />
      <line x1="90" y1="62" x2="90" y2="14" stroke="#c8a840" strokeWidth="0.5" opacity="0.5" />

      {/* Burst centres + satellites */}
      {bursts.map((b, i) => (
        <g key={i} className={`burst burst-${i}`}>
          <circle cx={b.cx} cy={b.cy} r="2.2" fill={b.color} opacity="0.5" />
          {b.satellites.map((s, j) => (
            <circle key={j} cx={b.cx + s.dx} cy={b.cy + s.dy} r="1.3" fill={b.color} opacity="0.35" />
          ))}
        </g>
      ))}

      {/* Ghost "30" watermark */}
      <text x="90" y="84" fontFamily="'Libre Baskerville', serif" fontSize="48" fill="#c8a840" opacity="0.1" textAnchor="middle">30</text>
      <text x="90" y="84" fontFamily="'Libre Baskerville', serif" fontSize="48" fill="none" stroke="#c8a840" strokeWidth="0.5" opacity="0.3" textAnchor="middle">30</text>
    </g>
  );
}
