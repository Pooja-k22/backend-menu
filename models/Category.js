const mongoose = require('mongoose');

// 3rd level - items are just strings
// 2nd level - subcategories
const SubcategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true },
  items: { type: [String], default: [] }, // 3rd level items
}, { _id: false });

// 1st level - categories
const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true },
  subcategories: { type: [SubcategorySchema], default: [] }, // 2nd level
});

module.exports = mongoose.model('Category', CategorySchema);
