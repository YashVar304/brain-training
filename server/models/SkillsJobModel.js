const mongoose = require('mongoose');

const skillsJobSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    jobProfileId: { type: String, required: true },
    jobProfileName: { type: String, required: true },
    jobProfileSkills: { type: [String], required: true },
});

const SkillsJob = mongoose.model('skillsJob', skillsJobSchema);
module.exports = SkillsJob;
