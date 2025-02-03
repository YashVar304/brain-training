const mongoose = require('mongoose');

const idealJobSchema = new mongoose.Schema({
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



const IdealJob = mongoose.model('IdealJob', idealJobSchema);

module.exports = IdealJob;