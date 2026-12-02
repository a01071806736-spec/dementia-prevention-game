import React from 'react';

interface StarIconProps {
  index: number;
  className?: string;
}

/**
 * 9 distinct celestial star shapes so seniors can effortlessly distinguish
 * each button in the 3x3 constellation grid.
 */
export const StarIcon: React.FC<StarIconProps> = ({ index, className = 'w-12 h-12' }) => {
  const variant = index % 9;

  switch (variant) {
    // 0: 클래식 오각별
    case 0:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 6L39.6 22.3L57.5 24.6L44.3 37L47.8 54.8L32 46.1L16.2 54.8L19.7 37L6.5 24.6L24.4 22.3L32 6Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 1: 사각 반짝별 (북극성 스타일)
    case 1:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 5C34.5 21 43 29.5 59 32C43 34.5 34.5 43 32 59C29.5 43 21 34.5 5 32C21 29.5 29.5 21 32 5Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="5" fill="#101A35" fillOpacity="0.28" />
        </svg>
      );

    // 2: 육각별 (다윗/눈꽃 별)
    case 2:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 6L38.5 19.5L53.5 19.5L45.5 32L53.5 44.5L38.5 44.5L32 58L25.5 44.5L10.5 44.5L18.5 32L10.5 19.5L25.5 19.5L32 6Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 3: 초승달과 작은 별
    case 3:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M37 10C24.5 11.5 15 21.8 15 34.5C15 48 26 58 39.5 58C45.5 58 50.8 55.8 55 52C44.5 51.5 36 42.8 36 32C36 22.8 41.8 15 50 11.8C46 10.2 41.6 9.5 37 10Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M49 18L51.3 23.2L57 23.9L52.8 27.8L53.9 33.4L49 30.6L44.1 33.4L45.2 27.8L41 23.9L46.7 23.2L49 18Z"
            fill="currentColor"
          />
        </svg>
      );

    // 4: 한가운데 빛나는 태양별 (8갈래)
    case 4:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="14" fill="currentColor" />
          <path
            d="M32 5V13M32 51V59M5 32H13M51 32H59M12.9 12.9L18.6 18.6M45.4 45.4L51.1 51.1M51.1 12.9L45.4 18.6M18.6 45.4L12.9 51.1"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      );

    // 5: 다이아몬드 보석별
    case 5:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 6L54 32L32 58L10 32L32 6Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 16L43 32L32 48L21 32L32 16Z"
            fill="#101A35"
            fillOpacity="0.22"
          />
        </svg>
      );

    // 6: 둥근 꽃별 (5잎)
    case 6:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="17" r="9.5" fill="currentColor" />
          <circle cx="46.3" cy="27.4" r="9.5" fill="currentColor" />
          <circle cx="40.8" cy="44.1" r="9.5" fill="currentColor" />
          <circle cx="23.2" cy="44.1" r="9.5" fill="currentColor" />
          <circle cx="17.7" cy="27.4" r="9.5" fill="currentColor" />
          <circle cx="32" cy="32" r="8" fill="#101A35" fillOpacity="0.24" />
        </svg>
      );

    // 7: 겹별 (고리 속 별)
    case 7:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="23" stroke="currentColor" strokeWidth="4" />
          <path
            d="M32 15L36.7 25.5L48 27L39.6 34.8L41.8 46L32 40.5L22.2 46L24.4 34.8L16 27L27.3 25.5L32 15Z"
            fill="currentColor"
          />
        </svg>
      );

    // 8: 빛나는 행성별 (둥근 원 + 고리)
    case 8:
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="15" fill="currentColor" />
          <ellipse
            cx="32"
            cy="32"
            rx="27"
            ry="9.5"
            transform="rotate(-22 32 32)"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
      );
  }
};

export const StarParticles: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  const particles = [
    { tx: '-38px', ty: '-42px', delay: '0ms', color: '#FFD54A' },
    { tx: '40px', ty: '-38px', delay: '40ms', color: '#4ADE80' },
    { tx: '-48px', ty: '8px', delay: '60ms', color: '#54D6FF' },
    { tx: '46px', ty: '14px', delay: '20ms', color: '#FFD54A' },
    { tx: '-24px', ty: '42px', delay: '80ms', color: '#4ADE80' },
    { tx: '28px', ty: '40px', delay: '50ms', color: '#54D6FF' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="animate-particle absolute h-3 w-3 rounded-full"
          style={
            {
              backgroundColor: p.color,
              animationDelay: p.delay,
              '--tx': p.tx,
              '--ty': p.ty,
              boxShadow: `0 0 10px ${p.color}`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
