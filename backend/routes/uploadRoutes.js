const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware'); // Multer config
const authMiddleware = require('../middleware/authMiddleware');
const User = require('../models/User');

// Route: Upload a profile photo
router.post('/photo', authMiddleware, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Normalize the file path for consistency across platforms
    let photoPath = req.file.path.replace(/\\/g, '/');
    if (!photoPath.startsWith('/')) {
      photoPath = '/' + photoPath;
    }

    // Save photo path to user profile (optional)
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { photo: photoPath },
      { new: true }
    );

    res.status(200).json({
      message: 'Photo uploaded successfully',
      photo: photoPath,
      user
    });
  } catch (err) {
    console.error('Photo upload error:', err);
    res.status(500).json({ message: 'Photo upload failed' });
  }
});

// Route: Test endpoint
router.post('/test-upload', (req, res) => {
  res.json({ message: 'Upload endpoint works!' });
});

module.exports = router;
