const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fullName: String,
  enrollmentNo: String,
  contact: String,
  altEmail: String,
  cgpa: String,
  department: String,
  branch: String,
  specialization: String,
  skills: String, // Stored as comma-separated string per your UI
  github: String,
  linkedin: String,
  profileImage: String, // URL/Path to image
  resumeUrl: String,    // URL/Path to PDF
  certificates: [{
    title: String,
    fileName: String,
    fileUrl: String
  }]
});

module.exports = mongoose.model('StudentProfile', studentProfileSchema);