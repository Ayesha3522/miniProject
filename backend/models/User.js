const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
  degree: String,
  college: String,
  university: String,
  cgpa: String,
  yearOfPassing: String
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: String,
  role: String
}, { _id: false });

const InternshipSchema = new mongoose.Schema({
  companyName: String,
  duration: String,
  description: String
}, { _id: false });

const CertificationSchema = new mongoose.Schema({
  course: String,
  platform: String,
  date: String
}, { _id: false });

const AchievementSchema = new mongoose.Schema({
  title: String,
  description: String
}, { _id: false });

const SkillSchema = new mongoose.Schema({
  programmingLanguages: [String],
  tools: [String],
  technologies: [String]
}, { _id: false });

const ExtraCurricularSchema = new mongoose.Schema({
  activities: String,
  hobbies: String,
  interests: String
}, { _id: false });

const UserSchema = new mongoose.Schema({
  // Core Auth Fields
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // Photo Path
  photo: { type: String },

  // Role Type: 'fresher' or 'employee'
  userType: { type: String, enum: ['fresher', 'employee'], required: true },

  // Common Fields
  phone: String,
  address: String,

  // For fresher resumes
  careerObjective: String,
  education: [EducationSchema],
  projects: [ProjectSchema],
  internships: [InternshipSchema],
  certifications: [CertificationSchema],
  achievements: [AchievementSchema],
  skills: SkillSchema,
  extraCurricular: ExtraCurricularSchema,

  // For employee resumes (optional, if reused)
  experience: [{
    jobTitle: String,
    company: String,
    duration: String,
    description: String
  }],
  summary: String,
  designation: String,
  website: String,
  awards: [String]

}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
