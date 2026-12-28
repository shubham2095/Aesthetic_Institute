import { found, validate } from './errors.js';

const list = (res, data) => res.json({ success: true, count: data.length, data });

export const crud = (model, schema, label, { order, prepare = (data) => data } = {}) => ({
  list: async (req, res) => list(res, await model.find({}, { order })),

  get: async (req, res) => res.json({ success: true, data: found(await model.findById(req.params.id), label) }),

  create: async (req, res) => {
    const data = await prepare(validate(schema, req.body), null);
    res.status(201).json({ success: true, data: await model.create(data) });
  },

  update: async (req, res) => {
    const current = found(await model.findById(req.params.id), label);
    const data = await prepare(validate(schema.partial(), req.body), current);
    res.json({ success: true, data: await model.update(current._id, data) });
  },

  remove: async (req, res) => {
    found(await model.remove(req.params.id), label);
    res.json({ success: true, message: `${label} deleted successfully`, data: {} });
  },
});

export { list };
