const IdealJob = require('../models/idealJobsModel')
const SavedJobs = require('../models/savedJobsModel')

async function saveIdealJobs(req, res, next) {
    try {
        const userId = req.user._id;
        const jobToSave = req.body;
        console.log("JobToSave",jobToSave, req.body);

        let job = await IdealJob.findOne({ actor: userId });
        if (job) {
            job.jobs.push(jobToSave);
            await job.save();
            return res.status(200).json({ message: 'Job saved successfully' });
        } else {
            const newJob = new IdealJob({
                actor: userId,
                jobs: [ jobToSave ]
            });
            await newJob.save();
            return res.status(200).json({ message: 'Job saved successfully' });
        }
    } catch (err) {
        return res.status(500).json({ message: 'Error saving job', error: err.message });
    }
}

async function getIdealJobs(req, res, next) {
    try {
        const userId = req.user._id;
        const jobs = await IdealJob.find({ actor: userId });
        return res.status(200).json(jobs );
    } catch (err) {
        return res.status(500).json({ message: 'Error getting jobs', error: err.message });
    }
}

async function checkSavedAndIdealJobs(req, res, next) {
    try {
        const userId = req.user._id;
        const jobId = req.params.job_id;
        console.log(req.params.job_id)
        const idealJobs = await IdealJob.find({ actor: userId });
        const savedJobs = await SavedJobs.find({ actor: userId });
        let idealJob = false;
        let savedJob = false;
        if(idealJobs.length > 0) {
            idealJobs[0].jobs.forEach(job => {
                if(job.job_id === jobId) {
                    idealJob = true;
                }
            });
        }
        if(savedJobs.length > 0) {
            savedJobs[0].jobs.forEach(job => {
                if(job.job_id === jobId) {
                    savedJob = true;
                }
            });
        }
        return res.status(200).json({ idealJob, savedJob });
    } catch (err) {
        return res.status(500).json({ message: 'Error checking saved jobs', error: err.message });
    }
}

async function deleteIdealJob(req, res, next) {
    try {
        const userId = req.user._id;
        const jobId = req.params.job_id;
        await IdealJob.updateOne({ actor: userId }, { $pull: { jobs: { job_id: jobId } } });
        return res.status(200).json({ message: 'Job deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting job', error: err.message });
    }
}

async function countIdealJobs(req, res, next) {
    try {
        const userId = req.user._id;
        console.log(userId);
        const jobs = await IdealJob.find({ actor: userId });
        console.log(jobs);
        if(jobs.length === 0) {
            return res.status(200).json({ count: 0 });
        }
        return res.status(200).json({ count: jobs[0].jobs.length });
    } catch (err) {
        return res.status(500).json({ message: 'Error getting jobs', error: err.message });
    }
}

const saveJobs = async (req, res) => {
    try {
        const actor = req.user._id
        const job = req.body;
        const savedJob = await SavedJobs.findOne({
            actor
        });
        if (savedJob) {
            savedJob.jobs.push(job);
            await savedJob.save();
            return res.status(200).json({
                message: 'Job saved successfully'
            });
        } else {
            const newSavedJob = new SavedJobs({
                actor,
                jobs: [job]
            });
            await newSavedJob.save();
            return res.status(200).json({
                message: 'Job saved successfully'
            });
        }
    }
    catch (err) {
        return res.status(500).json({
            message: 'Error saving job',
            error: err.message
        });
    }
};

const getSavedJobs = async (req, res) => {
    try {
        const actor = req.user._id;
        const jobs = await SavedJobs.find({
            actor
        });
        return res.status(200).json(jobs);
    }
    catch (err) {
        return res.status(500).json({
            message: 'Error getting jobs',
            error: err.message
        });
    }
};



const deleteSavedJob = async (req, res) => {
    try {
        const { actor, job_id } = req.body;
        await SavedJobs.updateOne({
            actor
        }, {
            $pull: {
                jobs: {
                    job_id
                }
            }
        });
        return res.status(200).json({
            message: 'Job deleted successfully'
        });
    }
    catch (err) {
        return res.status(500).json({
            message: 'Error deleting job',
            error: err.message
        });
    }
};



module.exports = {
    saveIdealJobs,
    getIdealJobs,
    checkSavedAndIdealJobs,
    deleteIdealJob,
    countIdealJobs,
    saveJobs,
    getSavedJobs,
    deleteSavedJob
};