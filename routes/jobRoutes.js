const express = require('express');
const jobRouter = express.Router();

const { saveJobs, getSavedJobs, checkSavedAndIdealJobs, deleteSavedJob,countIdealJobs ,saveIdealJobs,getIdealJobs,deleteIdealJob, } = require('../controllers/jobController');
jobRouter.post('/save-job', saveJobs);
jobRouter.get('/get-saved-jobs', getSavedJobs);
jobRouter.get('/check-saved-and-ideal-jobs/:job_id', checkSavedAndIdealJobs);
jobRouter.delete('/delete-saved-job/:job_id', deleteSavedJob);
jobRouter.get('/count', countIdealJobs);
jobRouter.post('/save-ideal-job', saveIdealJobs);
jobRouter.get('/get-ideal-jobs', getIdealJobs);
jobRouter.delete('/delete-ideal-job/:job_id', deleteIdealJob);




module.exports = jobRouter;
