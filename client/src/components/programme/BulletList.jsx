export const BulletList = ({ items, twoColumn }) => (
  <ul className={twoColumn ? 'mt-4 sm:columns-2 sm:gap-x-7' : 'mt-4 flex flex-col gap-2.5'}>
    {items.map((item) => (
      <li
        key={item}
        className={`relative break-inside-avoid pl-5 text-[0.83rem] leading-relaxed text-[var(--theme-brown-soft)] ${twoColumn ? 'mb-2.5' : ''}`}
      >
        <span
          aria-hidden
          className="absolute left-0 top-[0.5em] h-[7px] w-[7px] rounded-full border-[1.5px] border-[var(--gold)] bg-white"
        />
        {item}
      </li>
    ))}
  </ul>
);
