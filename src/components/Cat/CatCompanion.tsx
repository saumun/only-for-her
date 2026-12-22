// src/components/Cat/CatCompanion.tsx
import { memo, useState } from "react";

interface CatCompanionProps {
  show: boolean;
  speaking: boolean;
  message: string;
  tapHint: string;
}

export const CatCompanion = memo(function CatCompanion({
  show,
  speaking,
  message,
  tapHint,
}: CatCompanionProps) {
  const [extraSpeech, setExtraSpeech] = useState(false);

  if (!show) return null;

  return (
    <div className={`cat-companion ${speaking ? "is-speaking" : ""}`}>
      {/* Speech bubble */}
      {(speaking || extraSpeech) && (
        <div className="cat-speech" role="status">
          <p className="cat-speech-text handwritten">{message}</p>
        </div>
      )}

      {/* Cat character */}
      <button
        type="button"
        className="cat-character"
        onClick={() => setExtraSpeech((v) => !v)}
        aria-label="The cat says something"
      >
        <svg viewBox="0 0 140 180" width="120" height="150" overflow="visible">
          <defs>
            <radialGradient id="catFur" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F5D6A8" />
              <stop offset="100%" stopColor="#D9A86C" />
            </radialGradient>
            <radialGradient id="catBelly" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#FFF4E0" />
              <stop offset="100%" stopColor="#F0DCB8" />
            </radialGradient>
          </defs>

          {/* Tail — hanging from the top edge (attached to phone) */}
          <g className="cat-tail">
            <path
              d="M70,0 C70,14 78,26 70,38 C62,50 58,60 60,74"
              stroke="#C99A5F"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M70,0 C70,14 78,26 70,38 C62,50 58,60 60,74"
              stroke="#F5D6A8"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Head */}
          <g className="cat-head">
            {/* Ears */}
            <path d="M40,52 L46,26 L66,44 Z" fill="url(#catFur)" stroke="#9A6A3A" strokeWidth="1" />
            <path d="M100,52 L94,26 L74,44 Z" fill="url(#catFur)" stroke="#9A6A3A" strokeWidth="1" />
            <path d="M46,50 L50,36 L60,46 Z" fill="#F7B8C8" />
            <path d="M94,50 L90,36 L80,46 Z" fill="#F7B8C8" />

            {/* Face */}
            <circle cx="70" cy="70" r="32" fill="url(#catFur)" stroke="#9A6A3A" strokeWidth="1" />

            {/* Eyes */}
            <ellipse cx="57" cy="68" rx="7" ry="8" fill="#fff" />
            <ellipse cx="83" cy="68" rx="7" ry="8" fill="#fff" />
            <circle cx="57" cy="69" r="5" fill="#3A2A14" />
            <circle cx="83" cy="69" r="5" fill="#3A2A14" />
            <circle cx="55" cy="67" r="1.6" fill="#fff" />
            <circle cx="81" cy="67" r="1.6" fill="#fff" />

            {/* Nose */}
            <path d="M70,80 L66,84 L74,84 Z" fill="#F7A8C4" />
            {/* Mouth */}
            <path
              d="M70,84 Q66,88 62,86 M70,84 Q74,88 78,86"
              stroke="#7A4A2A"
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            />

            {/* Whiskers */}
            <path d="M40,76 Q32,74 28,72 M40,80 Q32,80 28,80" stroke="#9A6A3A" strokeWidth="1" fill="none" />
            <path d="M100,76 Q108,74 112,72 M100,80 Q108,80 112,80" stroke="#9A6A3A" strokeWidth="1" fill="none" />
          </g>

          {/* Body */}
          <g className="cat-body">
            <ellipse cx="70" cy="126" rx="30" ry="34" fill="url(#catFur)" stroke="#9A6A3A" strokeWidth="1" />
            <ellipse cx="70" cy="134" rx="18" ry="22" fill="url(#catBelly)" />
            {/* Paws */}
            <ellipse cx="52" cy="158" rx="10" ry="6" fill="#F0DCB8" />
            <ellipse cx="88" cy="158" rx="10" ry="6" fill="#F0DCB8" />
            {/* Little stripes */}
            <path d="M56,100 Q70,92 84,100" stroke="#9A6A3A" strokeWidth="1.2" fill="none" opacity="0.6" />
            <path d="M58,110 Q70,104 82,110" stroke="#9A6A3A" strokeWidth="1.2" fill="none" opacity="0.6" />
          </g>
        </svg>
      </button>

      {!speaking && !extraSpeech && (
        <p className="cat-hint handwritten">{tapHint}</p>
      )}
    </div>
  );
});