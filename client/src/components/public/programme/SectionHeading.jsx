export const SectionHeading = ({ eyebrow, title, accent, text, align = 'left', className = '' }) => {
  const u = align === 'center';
  return (
    <div className={`m26-reveal max-w-[660px] ${u ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.34em] text-[var(--theme-primary)]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3.5 text-[clamp(1.8rem,3.1vw,2.65rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--theme-text)]">
        {title} {accent && <span className="m26-serif font-medium italic text-[var(--theme-primary)]">{accent}</span>}
      </h2>
      <span
        aria-hidden
        className={`mt-3.5 block h-0.5 w-14 bg-linear-to-r from-[var(--gold)] to-transparent ${u ? 'mx-auto' : ''}`}
      />
      {text && <p className="mt-4 text-[0.98rem] font-light leading-[1.8] text-[var(--theme-brown-soft)]">{text}</p>}
    </div>
  );
};
