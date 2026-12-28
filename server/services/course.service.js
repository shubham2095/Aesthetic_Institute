const { Op } = require('sequelize');
const { Course } = require('../models');
const ApiError = require('../utils/ApiError');
const { newId } = require('../utils/id');
const { slugify } = require('../utils/slug');
const createCrud = require('./crud.factory');

// Keeps the paired fields in step (title / course_name, card / cover picture, eligibility texts)
const prepare = async (data, current) => {
  const course = { ...data };
  const merged = { ...current?.get({ plain: true }), ...course };
  if (course.title && !course.course_name) course.course_name = course.title;
  if (!merged.slug) course.slug = slugify(merged.title);
  if (course.coverImage && !merged.cardImage) course.cardImage = course.coverImage;
  if (course.cardImage && !merged.coverImage) course.coverImage = course.cardImage;
  if (course.eligible?.length) {
    if (!merged.eligibleShort) course.eligibleShort = course.eligible.join(', ');
    if (!merged.whoCanApply) course.whoCanApply = course.eligible.join(', ');
  }
  if (course.curriculumTopics) {
    course.curriculumTopics = course.curriculumTopics.map((topic) => ({ ...topic, _id: topic._id || newId() }));
  }
  return course;
};

const crud = createCrud({ Model: Course, label: 'Course', prepare });

const listFiltered = ({ parentCourse, isParentCourse, isMfaCourse } = {}) => {
  const where = {};
  if (typeof parentCourse === 'string') where.parentCourse = parentCourse;
  if (isParentCourse !== undefined) where.isParentCourse = isParentCourse === 'true';
  if (isMfaCourse !== undefined) where.isMfaCourse = isMfaCourse === 'true';
  return crud.list({ where });
};

/** One course by id, slug or title; a parent course comes with its sub courses. */
const getByKey = async (key) => {
  const course =
    (await Course.findByPk(key)) || (await Course.findOne({ where: { slug: key } })) || (await Course.findOne({ where: { title: key } }));
  if (!course) throw ApiError.notFound('Course not found');
  const data = course.toJSON();
  if (course.isParentCourse) {
    data.subCourses = await Course.findAll({
      where: { parentCourse: course.parentCourse || course.title, id: { [Op.ne]: course.id } },
    });
  }
  return data;
};

module.exports = { ...crud, listFiltered, getByKey };
