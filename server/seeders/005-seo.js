// Search engine titles, descriptions and business details (editable in Admin > Website Content > Seo)
const { createOnce } = require('../utils/seedHelpers');

module.exports = {
  async up({ models }) {
    for (const [key, value] of Object.entries(require('./data/seo.json'))) {
      await createOnce(models.Setting, { key }, { value });
    }
  },
};
