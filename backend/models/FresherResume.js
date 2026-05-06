const mongoose = require('mongoose');

const FresherResumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  personalInfo: {
    name: String,
    email: String,
    phone: String,
    address: String,
    photo: String
  },
  careerObjective: String,
  education: [
    {
      degree: String,
      college: String,
      university: String,
      cgpa: String,
      yearOfPassing: String,
    },
  ],
  skills: {
    programmingLanguages: [String],
    tools: [String],
    technologies: [String],
  },
  projects: [
    {
      title: String,
      description: String,
      techStack: String,
      role: String,
    },
  ],
  internships: [
    {
      companyName: String,
      duration: String,
      description: String,
    },
  ],
  certifications: [
    {
      course: String,
      platform: String,
      date: String,
    },
  ],
  achievements: [
    {
      title: String,
      description: String,
    },
  ],
  extraCurricular: {
    activities: String,
    hobbies: String,
    interests: String,
  },
  photo: String, // photo filename or URL
}, { timestamps: true });

module.exports = mongoose.model('FresherResume', FresherResumeSchema);
