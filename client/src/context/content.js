// Everything the website needs from the database, loaded once before the first page is drawn
let boot = { content: {}, courses: [], slides: [] };

export const setBoot = (data) => {
  boot = data;
};

export const getBoot = () => boot;

/** A piece of page content, edited in Admin > Website Content. */
export const siteText = (section, key) => boot.content[section]?.[key] ?? '';

/** Adds what stays in the code (icons, styling) to a list that comes from the database. */
export const withExtras = (items, extras) =>
  items.map((item, index) => (item && typeof item === 'object' ? { ...extras[index % extras.length], ...item } : item));
