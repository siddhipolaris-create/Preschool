import React from 'react';

export const StarMascot: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 120 110" fill="none" className={className} aria-hidden="true">
    {/* Little sparkling stars */}
    <path
      d="M84 14L86.4 20.4L93 21.4L88 26L89.3 32.5L83.5 29.2L77.7 32.5L79 26L74 21.4L80.6 20.4L84 14Z"
      fill="#FFD426"
      className="animate-twinkle"
    />
    <path
      d="M101 34L102.6 38.2L107 38.9L103.8 42L104.6 46.3L100.8 44.2L97 46.3L97.8 42L94.6 38.9L99 38.2L101 34Z"
      fill="#9EE0FA"
    />
    {/* Crescent moon */}
    <path
      d="M99 54C92 54 86.5 59.5 86.5 66.5C86.5 73.5 92 79 99 79C102.5 79 105.6 77.6 107.8 75.3C102 75.8 96.5 71.2 96.5 64.5C96.5 59.4 99.6 55.2 104 53.5C102.4 53.2 100.7 54 99 54Z"
      fill="#E0F5FE"
      stroke="#7DD3FC"
      strokeWidth="2"
    />
    {/* Main Smiling Star */}
    <path
      d="M48 12L57.5 34.2L81.4 36.8L63.4 52.8L68.4 76.4L48 64.1L27.6 76.4L32.6 52.8L14.6 36.8L38.5 34.2L48 12Z"
      fill="#FFD426"
      stroke="#F59E0B"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Rosy cheeks */}
    <ellipse cx="36" cy="49" rx="4" ry="2.4" fill="#FB923C" opacity="0.55" />
    <ellipse cx="60" cy="49" rx="4" ry="2.4" fill="#FB923C" opacity="0.55" />
    {/* Eyes */}
    <circle cx="40.5" cy="43.5" r="3.2" fill="#0F172A" />
    <circle cx="55.5" cy="43.5" r="3.2" fill="#0F172A" />
    <circle cx="41.6" cy="42.4" r="1.1" fill="#FFFFFF" />
    <circle cx="56.6" cy="42.4" r="1.1" fill="#FFFFFF" />
    {/* Smile */}
    <path
      d="M42 52C44.5 55.5 51.5 55.5 54 52"
      stroke="#0F172A"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const PencilBuddy: React.FC<{ className?: string }> = ({ className = 'w-14 h-24' }) => (
  <svg viewBox="0 0 80 140" fill="none" className={className} aria-hidden="true">
    {/* Red cap / eraser */}
    <rect x="24" y="10" width="32" height="16" rx="8" fill="#EF4444" />
    <rect x="24" y="22" width="32" height="7" rx="2" fill="#E2E8F0" />
    {/* Yellow pencil body */}
    <rect x="24" y="29" width="32" height="72" fill="#FFD426" stroke="#F59E0B" strokeWidth="2" />
    <line x1="34" y1="29" x2="34" y2="101" stroke="#F59E0B" strokeWidth="1.5" opacity="0.5" />
    <line x1="46" y1="29" x2="46" y2="101" stroke="#F59E0B" strokeWidth="1.5" opacity="0.5" />
    {/* Tip */}
    <path d="M24 101L40 129L56 101H24Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
    <path d="M35 120L40 129L45 120H35Z" fill="#1E293B" />
    {/* Eyes & smile */}
    <circle cx="34" cy="54" r="3" fill="#0F172A" />
    <circle cx="46" cy="54" r="3" fill="#0F172A" />
    <circle cx="35" cy="53" r="1" fill="#FFFFFF" />
    <circle cx="47" cy="53" r="1" fill="#FFFFFF" />
    <path d="M35 63C37.5 66 42.5 66 45 63" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
    {/* Cute waving arms */}
    <path d="M24 68C14 66 10 56 13 50" stroke="#0B5ED7" strokeWidth="4" strokeLinecap="round" />
    <path d="M56 68C66 72 69 80 65 86" stroke="#0B5ED7" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const RainbowCloudDecor: React.FC<{ className?: string }> = ({ className = 'w-44 h-28' }) => (
  <svg viewBox="0 0 200 120" fill="none" className={className} aria-hidden="true">
    <path d="M34 90C34 53.5 63.5 24 100 24C136.5 24 166 53.5 166 90" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" />
    <path d="M48 90C48 61.3 71.3 38 100 38C128.7 38 152 61.3 152 90" stroke="#FFD426" strokeWidth="10" strokeLinecap="round" />
    <path d="M62 90C62 69 79 52 100 52C121 52 138 69 138 90" stroke="#22C55E" strokeWidth="10" strokeLinecap="round" />
    {/* Fluffy clouds */}
    <path
      d="M22 98C15 98 10 93 10 86C10 80 14.5 75 20.5 74.2C22.5 67.5 28.7 63 36 63C44.5 63 51.5 69.5 52.3 77.8C56.8 78.8 60 82.8 60 87.5C60 93.3 55.3 98 49.5 98H22Z"
      fill="#FFFFFF"
      stroke="#BAE6FD"
      strokeWidth="2.5"
    />
    <path
      d="M148 98C141.5 98 136 93 136 86.5C136 81 140 76.4 145.5 75.3C147.6 68.7 153.8 64 161 64C169.3 64 176.2 70.2 177.2 78.3C181.7 79.4 185 83.4 185 88.2C185 93.6 180.6 98 175.2 98H148Z"
      fill="#FFFFFF"
      stroke="#BAE6FD"
      strokeWidth="2.5"
    />
  </svg>
);

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.25 3.6-6.25 3.6Z" />
  </svg>
);

export const WaveDivider: React.FC<{ fillClass?: string; flip?: boolean }> = ({
  fillClass = 'fill-white',
  flip = false,
}) => (
  <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block w-full h-8 sm:h-12 md:h-14">
      <path
        d="M0,32 C240,72 480,0 720,34 C960,68 1200,12 1440,38 L1440,70 L0,70 Z"
        className={fillClass}
      />
    </svg>
  </div>
);
