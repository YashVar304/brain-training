const mongoose = require('mongoose');

const savedJobsSchema = new mongoose.Schema({
    actor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    jobs: [
        {
            type: Object,
        }
    ]
});



const SavedJobs = mongoose.model('SavedJobs', savedJobsSchema);

module.exports = SavedJobs;