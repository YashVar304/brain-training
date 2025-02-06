const IdealJob = require('../models/idealJobsModel')

async function saveJobs(req, res, next) {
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

async function getJobs(req, res, next) {
    try {
        const userId = req.user._id;
        const jobs = await IdealJob.find({ actor: userId });
        return res.status(200).json(jobs );
    } catch (err) {
        return res.status(500).json({ message: 'Error getting jobs', error: err.message });
    }
}

async function checkSavedJobs(req, res, next) {
    try {
        const userId = req.user._id;
        console.log(userId);
        const jobId = req.params.job_id;
        const jobs = await IdealJob.find({ actor: userId });
        // Add your logic here to check saved jobs
        if(jobs.length === 0) {
            return res.status(200).json({ message: 'No saved jobs' });
        }
        const job = jobs[0].jobs.find( job => job.job_id === jobId );
        if(!job) {
            return res.status(200).json({ isSaved: false });
        }

        return res.status(200).json( { isSaved: true });
    } catch (err) {
        return res.status(500).json({ message: 'Error checking saved jobs', error: err.message });
    }
}

async function deleteJob(req, res, next) {
    try {
        const userId = req.user._id;
        const jobId = req.params.job_id;
        await IdealJob.updateOne({ actor: userId }, { $pull: { jobs: { job_id: jobId } } });
        return res.status(200).json({ message: 'Job deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting job', error: err.message });
    }
}

async function countJobs(req, res, next) {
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

module.exports = {
    saveJobs,
    getJobs,
    checkSavedJobs,
    deleteJob,
    countJobs
};