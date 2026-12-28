const { Blog } = require('../models');
const ApiError = require('../utils/ApiError');
const { slugify } = require('../utils/slug');
const createCrud = require('./crud.factory');

const prepare = async ({ slug, ...data }, current) => {
  if (slug) return { ...data, slug: slugify(slug) };
  return current?.slug ? data : { ...data, slug: slugify(data.title) };
};

const crud = createCrud({ Model: Blog, label: 'Blog', order: [['publishedDate', 'DESC']], prepare });

const listByCategory = (category) => crud.list(typeof category === 'string' ? { where: { category } } : {});

const getBySlug = async (slug) => {
  const blog = await Blog.findOne({ where: { slug } });
  if (!blog) throw ApiError.notFound('Blog not found');
  return blog;
};

const countView = async (slug) => {
  const blog = await getBySlug(slug);
  await blog.increment('views', { silent: true });
  return { views: blog.views + 1 };
};

module.exports = { ...crud, listByCategory, getBySlug, countView };
