/* eslint-disable react/prop-types */
import { useId } from 'react';

const LogoMark = ({ className = '', title = 'Meme Generator' }) => {
  const reactId = useId().replace(/:/g, '');
  const badgeId = `meme-badge-${reactId}`;
  const frameId = `meme-frame-${reactId}`;

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={badgeId} x1="6" y1="2" x2="58" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#134e4a" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={frameId} x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6ee7b7" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${badgeId})`} />
      <rect
        x="1.75"
        y="1.75"
        width="60.5"
        height="60.5"
        rx="14.25"
        fill="none"
        stroke="#34d399"
        strokeOpacity="0.5"
        strokeWidth="2.5"
      />
      <rect
        x="13"
        y="15"
        width="38"
        height="34"
        rx="7"
        fill="#020617"
        stroke={`url(#${frameId})`}
        strokeWidth="2.4"
      />
      <rect x="18" y="19.5" width="28" height="3.4" rx="1.7" fill="#ecfdf5" />
      <path
        d="M23.2 39.2V26.4L32 34.2l8.8-7.8v12.8"
        fill="none"
        stroke="#ecfdf5"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="18" y="41.2" width="28" height="3.4" rx="1.7" fill="#ecfdf5" />
      <path d="M49.2 9.4 50.5 13l3.6 1.3-3.6 1.3-1.3 3.6-1.3-3.6L44.3 14.3 47.9 13Z" fill="#fde68a" />
    </svg>
  );
};

export default LogoMark;
