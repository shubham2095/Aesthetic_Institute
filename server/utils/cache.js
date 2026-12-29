// Keeps the result of a slow, often repeated read in memory. Any change made in the admin clears everything.
const caches = new Set();

/** `load` runs again after a change, or after five minutes in case the database was edited directly. */
const cached = (load) => {
  let entry;
  const cache = {
    get: () => {
      if (!entry || Date.now() - entry.at > 5 * 60 * 1000) {
        const value = load();
        entry = { at: Date.now(), value };
        // A failed read is not remembered
        value.catch(() => { entry = undefined; });
      }
      return entry.value;
    },
    clear: () => { entry = undefined; },
  };
  caches.add(cache);
  return cache;
};

const clearAll = () => caches.forEach((cache) => cache.clear());

module.exports = { cached, clearAll };
