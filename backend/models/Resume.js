const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: Number, required: false } // Level as a percentage (0–100)
}, { _id: false });

const EducationSchema = new mongoose.Schema({
  school: String,
  duration: String,
  degree: String,
  description: String
}, { _id: false });

const ExperienceSchema = new mongoose.Schema({
  jobTitle: String,
  company: String,
  duration: String,
  description: String
}, { _id: false });

const ResumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Basic Info
  fullName: { type: String },
  designation: { type: String },
  email: { type: String },
  phone: { type: String },
  website: { type: String },
  address: { type: String },
  summary: { type: String },
  photo: { type: String }, // Store base64 or image URL if needed

  // Arrays
  skills: [SkillSchema],
  awards: [String],
  education: [EducationSchema],
  experience: [ExperienceSchema],

}, { timestamps: true });

module.exports = mongoose.model('Resume', ResumeSchema);
