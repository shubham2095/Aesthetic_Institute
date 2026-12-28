const ApiError = require('../utils/ApiError');

/** Standard list / get / create / update / delete for a simple table. `prepare` adjusts the data before saving. */
const createCrud = ({ Model, label, order = [['createdAt', 'DESC']], prepare = async (data) => data }) => {
  const find = async (id) => {
    const row = await Model.findByPk(String(id));
    if (!row) throw ApiError.notFound(`${label} not found`);
    return row;
  };

  return {
    find,
    list: (options = {}) => Model.findAll({ order, ...options }),
    get: find,
    create: async (input) => Model.create(await prepare(input, null)),
    update: async (id, input) => {
      const row = await find(id);
      return row.update(await prepare(input, row));
    },
    remove: async (id) => (await find(id)).destroy(),
  };
};

module.exports = createCrud;
