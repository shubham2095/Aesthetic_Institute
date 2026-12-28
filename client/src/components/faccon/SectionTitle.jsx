export function SectionTitle({ flowers = 'both' }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[var(--theme-bg)] to-[var(--theme-surface)] opacity-[0.94]" />
      <div className="absolute -left-8 top-0 h-72 w-72 rounded-full bg-[var(--theme-text)]/[0.06] blur-3xl" />
      <div className="absolute left-10 top-8 h-56 w-56 rounded-full bg-[var(--theme-text)]/[0.05] blur-2xl opacity-90" />
      <div className="absolute right-0 top-6 h-72 w-72 rounded-full bg-[var(--theme-text)]/[0.04] blur-3xl" />
      <div className="faccon-about-bg-one absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[var(--theme-text)]/[0.055] blur-3xl" />
      <div className="faccon-about-bg-two absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[var(--theme-text)]/[0.045] blur-3xl" />
      <div className="faccon-about-bg-three absolute top-1/3 right-1/4 h-56 w-56 rounded-full bg-[var(--theme-text)]/[0.04] blur-3xl" />
      {flowers !== 'none' && (
        <>
          {(flowers === 'both' || flowers === 'left') && (
            <div className="faccon-flower-left absolute left-0 top-0 h-[24rem] w-[24rem] opacity-[0.28] md:h-[28rem] md:w-[28rem]">
              <svg viewBox="0 0 320 320" className="h-full w-full text-[var(--theme-text)]/[0.22]">
                <g fill="none" stroke="currentColor" strokeWidth="1.3" opacity="0.88">
                  <path d="M40 28 C84 78, 104 128, 134 188 C154 226, 178 264, 214 312" />
                  <path d="M108 120 C82 112, 70 92, 52 72" />
                  <path d="M122 146 C88 142, 66 128, 42 108" />
                  <path d="M144 186 C114 184, 88 170, 62 146" />
                  <path d="M168 222 C138 220, 116 208, 86 186" />
                  <path d="M194 258 C166 258, 142 246, 114 224" />
                  <path d="M118 118 C134 98, 154 86, 182 78" />
                  <path d="M138 150 C160 132, 188 120, 218 114" />
                  <path d="M156 188 C184 176, 210 168, 242 166" />
                </g>
              </svg>
            </div>
          )}
          {(flowers === 'both' || flowers === 'right') && (
            <div className="faccon-flower-right absolute right-0 top-8 hidden h-[26rem] w-[20rem] opacity-24 md:block">
              <svg viewBox="0 0 260 360" className="h-full w-full text-[var(--theme-text)]/[0.2]">
                <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.9">
                  <path d="M230 12 C198 60, 182 118, 154 176 C128 234, 96 286, 38 344" />
                  <path d="M170 106 C190 98, 206 84, 226 62" />
                  <path d="M156 138 C180 134, 204 122, 232 96" />
                  <path d="M138 178 C166 174, 190 164, 220 140" />
                  <path d="M118 220 C146 216, 170 206, 198 184" />
                  <path d="M96 266 C122 262, 148 252, 178 230" />
                </g>
              </svg>
            </div>
          )}
        </>
      )}
    </div>
  );
}
