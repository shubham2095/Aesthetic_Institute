import { siteText } from '@/context/content.js';
export const LegalLayout = ({ title, accentTitle, lastUpdated }) => (
  <div className="mb-16 border-b border-(--theme-border) pb-12 text-center sm:text-left">
    <div className="inline-flex items-center gap-3 rounded-full border border-(--theme-border) bg-white px-4 py-2 shadow-[0_8px_20px_rgba(90,16,35,0.05)] mb-8">
      <span className="block h-px w-8 bg-(--theme-primary)" />
      <span className="theme-section-note text-xs tracking-[0.3em]!">{siteText('legal/Legal', 'legal_document')}</span>
    </div>
    <h1 className="theme-heading text-4xl md:text-6xl tracking-[-0.04em] leading-[0.95] mb-6 text-(--theme-text)">
      {title} <span className="theme-heading-accent italic">{accentTitle}.</span>
    </h1>
    <p className="theme-subtext text-xl font-semibold text-(--theme-primary)">
      {siteText('legal/Legal', 'last_updated')}{' '}
      {lastUpdated}
    </p>
  </div>
);
export const LegalSection = ({ title, accentTitle, children }) => (
  <section className="space-y-8">
    {(title || accentTitle) && (
      <h2 className="theme-heading text-2xl md:text-3xl xl:text-4xl tracking-tight text-(--theme-text)">
        {title} {accentTitle && <span className="theme-heading-accent italic font-medium">{accentTitle}</span>}
      </h2>
    )}
    <div className="space-y-6">{children}</div>
  </section>
);
export const LegalList = ({ items, columns = 1 }) => (
  <ul className={`grid grid-cols-1 ${columns > 1 ? `md:grid-cols-${columns}` : ''} gap-4`}>
    {items.map((item, index) => (
      <li
        key={index}
        className={`flex gap-4 ${columns > 1 ? 'p-4 rounded-2xl bg-(--theme-surface)/50 border border-(--theme-border)' : ''}`}
      >
        <span className={`h-2 w-2 rounded-full bg-(--theme-primary) shrink-0 ${columns > 1 ? 'mt-2' : 'mt-2.5'}`} />
        <p className="text-sm">
          {item.title ? (
            <>
              <strong className="text-(--theme-text)">{item.title}</strong> {item.content}
            </>
          ) : (
            item.content || item
          )}
        </p>
      </li>
    ))}
  </ul>
);
