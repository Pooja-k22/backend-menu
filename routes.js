// import server
const express = require('express')
const { getAllCategories, getCategoryBySlug } = require('./controller/categoryController');

// instance
const route = new express.Router()

// GET all categories
route.get('/', getAllCategories);

// GET category by slug
route.get('/:slug', getCategoryBySlug);


// routes export
module.exports = route