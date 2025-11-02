const express = require('express');
const authRoutes = require('./auth.routes');
const contactRoutes = require('./contact.routes');
const blogRoutes = require('./blog.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/contact', contactRoutes);
router.use('/blogs', blogRoutes);

module.exports = router;
