const express = require('express');
const blogController = require('../controllers/blogController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Public routes
 
router.get('/', blogController.getAllBlogs);
 

// Protected routes (require authentication)
router.post('/', authMiddleware, blogController.createBlog);
router.get('/author/my-blogs', authMiddleware, blogController.getMyBlogs);
router.patch('/:id', authMiddleware, blogController.updateBlog);
router.delete('/:id', authMiddleware, blogController.deleteBlog);

module.exports = router;
