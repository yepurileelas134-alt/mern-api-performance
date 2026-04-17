const express = require('express');
const router = express.Router();

const protect = require('../middleware/auth.middleware');
const {
  getPosts,
  getPostById,
  createPost,
  deletePost
} = require('../controllers/post.controller');

router.get('/', getPosts);
router.get('/:id', getPostById);
router.post('/', protect, createPost);
router.delete('/:id', protect, deletePost);

module.exports = router;
