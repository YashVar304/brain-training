const express = require('express');
const jobRouter = express.Router();

const { saveJobs, getJobs, checkSavedJobs, deleteJob ,countJobs} = require('../controllers/jobController');

jobRouter.post('/save-job', saveJobs);
jobRouter.get('/get-jobs', getJobs);
jobRouter.get('/check-jobs/:job_id', checkSavedJobs);
jobRouter.delete('/delete-job/:job_id', deleteJob);
jobRouter.get('/count', countJobs);

module.exports = jobRouter;
