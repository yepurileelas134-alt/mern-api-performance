const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true // Index for filtering by author
  }
}, { timestamps: true });

// Compound index: filter by author + sort by createdAt
postSchema.index({ author: 1, createdAt: -1 });

// Index for global feed sorting
postSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Post', postSchema);
