const express = require('express');
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Public route - anyone can submit
router.post('/submit', contactController.submitContactForm);

// Admin-only routes - require authentication
router.get('/submissions', authMiddleware, contactController.getAllSubmissions);
router.get('/submissions/:id', authMiddleware, contactController.getSubmissionById);
router.get('/submissions/email/:email', authMiddleware, contactController.getSubmissionsByEmail);
router.patch('/submissions/:id/status', authMiddleware, contactController.updateSubmissionStatus);
router.delete('/submissions/:id', authMiddleware, contactController.deleteSubmission);
router.get('/statistics', authMiddleware, contactController.getStatistics);

module.exports = router;
