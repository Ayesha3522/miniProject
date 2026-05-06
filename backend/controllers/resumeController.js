const Resume = require('../models/Resume');
const FresherResume = require('../models/FresherResume');

// GET resume by user (employee)
exports.getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json(resume);
  } catch (err) {
    console.error('Error fetching resume:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// CREATE or UPDATE resume (employee)
exports.createOrUpdateResume = async (req, res) => {
  try {
    console.log('🔍 Logged-in user:', req.user);

    const data = {
      ...req.body,
      user: req.user._id,
    };

    // Sanitize skill levels if skills is an array
    if (Array.isArray(data.skills)) {
      data.skills = data.skills.map(skill => ({
        name: (skill.name || '').trim(),
        level: Number(skill.level) || 0,
      }));
    }

    let resume = await Resume.findOne({ user: req.user._id });

    if (resume) {
      // Update existing resume
      resume = await Resume.findOneAndUpdate({ user: req.user._id }, data, { new: true });
    } else {
      // Create new resume
      resume = new Resume(data);
      await resume.save();
    }

    res.json(resume);
  } catch (err) {
    console.error('Error saving resume:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// CREATE or UPDATE fresher resume
exports.saveFresherResume = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const userId = req.user._id;
    const resumeData = { ...req.body };

    console.log('📦 Received resume data:', JSON.stringify(resumeData, null, 2));

    if (resumeData.personalInfo) {
      resumeData.name = resumeData.personalInfo.name || '';
      resumeData.email = resumeData.personalInfo.email || '';
      resumeData.phone = resumeData.personalInfo.phone || '';
      resumeData.address = resumeData.personalInfo.address || '';
      resumeData.photo = resumeData.personalInfo.photo || '';
      delete resumeData.personalInfo;
    }

    // ✅ Force all expected array fields into arrays
    const arrayFields = ['education', 'projects', 'internships', 'certifications', 'achievements'];
    arrayFields.forEach(field => {
      if (resumeData[field] && !Array.isArray(resumeData[field])) {
        resumeData[field] = [resumeData[field]];
      }
    });

    if (!resumeData.skills) resumeData.skills = {};
    ['programmingLanguages', 'tools', 'technologies'].forEach(key => {
      if (resumeData.skills[key] && !Array.isArray(resumeData.skills[key])) {
        resumeData.skills[key] = [resumeData.skills[key]];
      }
    });

    if (!resumeData.extraCurricular) resumeData.extraCurricular = {
      activities: '',
      hobbies: '',
      interests: '',
    };

    console.log('✅ Normalized resume data:', JSON.stringify(resumeData, null, 2));

    let existingResume = await FresherResume.findOne({ user: userId });

    if (existingResume) {
      existingResume.set({ ...resumeData });
      await existingResume.save();
      return res.status(200).json({ message: 'Fresher resume updated successfully', resume: existingResume });
    }

    const newResume = new FresherResume({ ...resumeData, user: userId });
    await newResume.save();

    res.status(201).json({ message: 'Fresher resume saved successfully', resume: newResume });

  } catch (err) {
    console.error('❌ Detailed error in saveFresherResume:', err);
    res.status(500).json({ message: 'Failed to save resume', error: err.message });
  }
};
