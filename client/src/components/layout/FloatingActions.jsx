export const FloatingActions = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <style>{`
        @keyframes gff-float-a {
          0%, 100% { transform: translate3d(0,0,0) rotate(0deg) scale(1); opacity: 0.55; }
          50% { transform: translate3d(22px,-18px,0) rotate(10deg) scale(1.08); opacity: 0.75; }
        }
        @keyframes gff-float-b {
          0%, 100% { transform: translate3d(0,0,0) rotate(0deg) scale(1); opacity: 0.45; }
          50% { transform: translate3d(-18px,20px,0) rotate(-12deg) scale(1.06); opacity: 0.65; }
        }
        @keyframes gff-fade-drift {
          0%, 100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(0,-12px,0) scale(1.07); }
        }
        .gff-a { animation: gff-float-a 14s ease-in-out infinite; }
        .gff-b { animation: gff-float-b 16s ease-in-out infinite; }
        .gff-c { animation: gff-fade-drift 12s ease-in-out infinite; }
      `}</style>
    <div className="gff-c absolute -left-24 top-10 h-72 w-72 rounded-full bg-(--theme-primary)/10 blur-3xl opacity-60" />
    <div
      className="gff-c absolute -right-28 top-28 h-80 w-80 rounded-full bg-(--theme-primary-soft)/12 blur-3xl opacity-50"
      style={{
        animationDelay: '0.7s',
      }}
    />
    <div
      className="gff-b absolute left-16 bottom-0 h-96 w-96 rounded-full bg-(--theme-primary-soft)/10 blur-[120px] opacity-35"
      style={{
        animationDelay: '0.3s',
      }}
    />
    <div
      className="gff-a absolute left-4 top-1/4 opacity-25"
      style={{
        transformOrigin: 'top left',
      }}
    >
      <svg viewBox="0 0 120 120" className="h-32 w-32" fill="none">
        <path
          d="M60 18c10 26-10 32-18 38 20 2 28 14 24 26-6 18-28 20-40 6 10-10 10-22 0-28 14-8 20-8 34-24Z"
          fill="currentColor"
          opacity="0.8"
          style={{
            color: 'var(--theme-primary)',
          }}
        />
        <ellipse
          cx="62"
          cy="58"
          rx="16"
          ry="12"
          fill="currentColor"
          opacity="0.35"
          style={{
            color: 'var(--theme-primary-soft)',
          }}
        />
      </svg>
    </div>
    <div
      className="gff-b absolute right-6 top-52 opacity-20"
      style={{
        transformOrigin: 'top right',
      }}
    >
      <svg viewBox="0 0 120 120" className="h-36 w-36" fill="none">
        <path
          d="M60 22c14 20 2 26-8 36 20 0 26 14 20 26-8 16-30 14-40 0 10-6 12-18 4-26 14-6 18-10 24-36Z"
          fill="currentColor"
          opacity="0.85"
          style={{
            color: 'var(--theme-primary-soft)',
          }}
        />
        <circle
          cx="60"
          cy="60"
          r="10"
          fill="currentColor"
          opacity="0.35"
          style={{
            color: 'var(--theme-primary)',
          }}
        />
      </svg>
    </div>
    <div className="gff-a absolute left-10 bottom-28 opacity-18">
      <svg viewBox="0 0 120 120" className="h-44 w-44" fill="none">
        <path
          d="M18 62c18-24 40-36 56-42-2 18-16 42-36 56 16 10 18 28 6 42-26-8-40-28-26-56Z"
          fill="currentColor"
          opacity="0.75"
          style={{
            color: 'var(--theme-primary)',
          }}
        />
        <path
          d="M32 76c22-6 40-20 54-40"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
          style={{
            color: 'var(--theme-primary-soft)',
          }}
        />
      </svg>
    </div>
  </div>
);
