// Text, lists and pictures of the website's pages (editable in Admin > Website Content)
const { createOnce } = require('../utils/seedHelpers');

module.exports = {
  async up({ models }) {
    for (const [key, value] of Object.entries(require('./data/site-content.json'))) {
      await createOnce(models.Setting, { key }, { value });
    }
  },
};
