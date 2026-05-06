const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET /api/resume
// @desc    Get resume of logged-in user
// @access  Private
router.get('/', authMiddleware, resumeController.getResume);

// @route   POST /api/resume
// @desc    Create or update resume for logged-in user
// @access  Private
router.post('/', authMiddleware, resumeController.createOrUpdateResume);
router.post('/fresher', authMiddleware, resumeController.saveFresherResume);

module.exports = router;
