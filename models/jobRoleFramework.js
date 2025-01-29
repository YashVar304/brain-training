const mongoose = require("mongoose");

const jobRoleFrameworkSchema = new mongoose.Schema({
  userId: { type: String },
  careerPathId: { type: String },
  jobRole: { type: String },
  framework: { type: Object },
  username: { type: String }
});

const JobRoleFramework = mongoose.model(
  "JobRoleFramework",
  jobRoleFrameworkSchema
);

module.exports = JobRoleFramework;
