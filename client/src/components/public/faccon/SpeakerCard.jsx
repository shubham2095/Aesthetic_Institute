import { initials } from '@/services/faccon.js';
import { useState } from 'react';
export function SpeakerCard({ name, imageSrc }) {
  const [showImage, setShowImage] = useState(!!imageSrc);
  return (
    <div className="relative z-0 w-full min-h-0 overflow-hidden bg-[var(--theme-surface)]">
      <div className="relative aspect-3/4 w-full min-h-[320px] sm:min-h-[360px] md:aspect-[4/5] md:min-h-[400px] lg:min-h-[440px]">
        {showImage && imageSrc ? (
          <img
            src={imageSrc}
            alt={name || 'Speaker'}
            className="relative z-0 h-full w-full object-cover object-top transition duration-[1100ms] ease-out group-hover:scale-[1.05]"
            onError={() => setShowImage(false)}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="relative z-0 flex min-h-80 w-full items-center justify-center bg-linear-to-br from-[var(--theme-surface)] via-[var(--theme-surface-soft)] to-[var(--theme-surface-soft)] sm:min-h-90 md:min-h-100 lg:min-h-110">
            <span className="text-5xl font-extralight tracking-tight text-[var(--theme-primary)] md:text-7xl lg:text-8xl">
              {initials(name || '')}
            </span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[38%] bg-linear-to-t from-[var(--theme-bg)]/78 via-[var(--theme-surface)]/25 to-transparent"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 z-[2] px-4 pb-4 pt-10 md:px-6 md:pb-5 md:pt-14">
          <p className="text-center text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-[var(--theme-text)] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] md:text-[1.2rem] lg:text-[1.3rem]">
            {name}
          </p>
        </div>
      </div>
    </div>
  );
}
