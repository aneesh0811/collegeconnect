const mongoose = require('mongoose');

// Define schema (like a table in SQL)
// Each field has a type and rules
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },      // Must provide name
  email: { type: String, required: true, unique: true }, // Email must be unique
  password: { type: String, required: true },  // Will be stored encrypted
  college: { type: String },                   // Optional
  skills: { type: [String] },                  // Example: ["React", "ML"]
  bio: { type: String },                       // Short user intro
  profilePic: { type: String }                 // URL of profile image
}, { timestamps: true }); // Auto-create "createdAt" & "updatedAt"

module.exports = mongoose.model('User', userSchema);