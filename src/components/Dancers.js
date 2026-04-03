import React from 'react';

export default function Dancers() {
  return (
    <g>
      {/* ── LEAD DANCER (left, darker brown) ── */}

      {/* Head */}
      <ellipse cx="64" cy="120" rx="8" ry="9" fill="#4a3a28" />
      {/* Neck */}
      <rect x="61" y="128" width="6" height="7" rx="2" fill="#4a3a28" />
      {/* Torso */}
      <path d="M54 135 C52 148 51 160 53 172 C55 182 60 187 68 188 C76 189 80 183 81 172 C82 160 80 148 77 135 Z" fill="#4a3a28" />
      {/* Left arm — reaching out to left */}
      <path d="M54 142 C46 139 36 137 26 140 C22 141 20 144 21 147 C22 150 26 151 30 150 C38 148 46 146 54 148" fill="none" stroke="#4a3a28" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="21" cy="147" rx="4" ry="3" fill="#4a3a28" />
      {/* Right arm — reaching toward follow */}
      <path d="M77 140 C86 136 96 134 106 137 C110 139 112 142 110 145 C108 148 104 148 100 146 C92 143 84 142 77 144" fill="none" stroke="#4a3a28" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="110" cy="143" rx="4" ry="3" fill="#4a3a28" />
      {/* Hips */}
      <path d="M55 172 C53 180 52 190 54 200 C56 206 62 209 68 209 C74 209 78 206 79 200 C80 190 79 180 79 172 Z" fill="#3e3020" />
      {/* Left leg — forward */}
      <path d="M58 208 C56 222 54 238 52 254 C50 268 50 280 52 290 C53 296 57 299 61 298 C65 297 67 293 66 287 C64 276 64 264 66 250 C68 236 70 222 68 208 Z" fill="#4a3a28" />
      <ellipse cx="57" cy="296" rx="7" ry="4" fill="#3e3020" />
      {/* Right leg — back, bent */}
      <path d="M70 208 C72 220 76 234 78 248 C80 260 80 272 76 282 C73 290 68 294 65 292" fill="#3a2c1c" />
      <ellipse cx="74" cy="282" rx="7" ry="4" fill="#3e3020" />

      {/* ── FOLLOW DANCER (right, warm tan, dress) ── */}

      {/* Head */}
      <ellipse cx="122" cy="116" rx="8" ry="9" fill="#6a5a40" />
      {/* Hair — slightly longer to one side */}
      <path d="M114 116 C113 122 114 128 116 130 C118 132 120 130 120 128" fill="#5a4a30" />
      {/* Neck */}
      <rect x="119" y="124" width="6" height="7" rx="2" fill="#6a5a40" />
      {/* Torso */}
      <path d="M112 131 C110 144 110 158 112 170 C114 180 120 185 128 184 C134 183 138 177 138 167 C138 155 136 142 133 131 Z" fill="#6a5a40" />
      {/* Left arm — reaching toward lead */}
      <path d="M112 138 C104 134 96 132 110 143" fill="none" stroke="#6a5a40" strokeWidth="6" strokeLinecap="round" />
      {/* Right arm — raised elegantly */}
      <path d="M133 136 C140 130 148 124 152 118 C154 115 153 112 150 112 C147 112 144 115 142 119 C138 125 134 132 132 138" fill="none" stroke="#6a5a40" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="150" cy="112" rx="3.5" ry="3" fill="#6a5a40" />
      {/* Skirt / dress flare — WCS signature */}
      <path
        d="M112 170 C108 182 104 196 100 212 C98 220 99 228 104 232 C108 235 113 232 116 226
           C120 218 122 206 124 194 C126 182 127 172 128 184
           C129 196 130 210 132 224 C134 234 138 240 143 238
           C148 236 150 228 148 218 C144 204 138 190 136 176
           C135 170 135 165 138 167"
        fill="#5e4e36"
      />
      {/* Left leg */}
      <path d="M106 228 C104 242 104 256 106 268 C108 278 112 284 116 282" fill="#6a5a40" />
      <ellipse cx="108" cy="272" rx="6" ry="4" fill="#5a4a30" />
      {/* Right leg */}
      <path d="M138 228 C140 242 140 256 138 268 C136 276 132 280 128 278" fill="#5e4e36" />
      <ellipse cx="137" cy="268" rx="6" ry="4" fill="#5a4a30" />
    </g>
  );
}
