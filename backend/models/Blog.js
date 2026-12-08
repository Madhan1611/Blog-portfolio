const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  excerpt: { type: String, trim: true, maxlength: 300, default: '' },
  content: { type: String, required: true, trim: true },
  coverImage: { type: String, trim: true, default: '' },
  category: { type: String, trim: true, default: 'General' },
  published: { type: Boolean, default: true },
  author: { type: String, default: 'Admin' }
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
