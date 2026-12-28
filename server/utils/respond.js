const ok = (res, data, extra) => res.json({ success: true, ...extra, data });
const list = (res, data) => ok(res, data, { count: data.length });
const created = (res, data) => res.status(201).json({ success: true, data });

module.exports = { ok, list, created };
