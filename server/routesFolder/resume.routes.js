const express = require('express');
const resumeRouter = express.Router();
const { getResumeById, updateResumeById, createResume, deleteResumeById, getAllResumes } = require('../controllersFolder/resume.controller.js');
// update resume controller path

// Route to get a resume by ID
resumeRouter.get('/:resumeId', getResumeById);

// Route to update a resume by ID
resumeRouter.patch('/:resumeId', updateResumeById);

// Route to create a new resume
resumeRouter.post('/', createResume);

// Route to get all resumes
resumeRouter.get('/', getAllResumes);

// Route to delete a resume by ID
resumeRouter.delete('/:resumeId', deleteResumeById);

module.exports = resumeRouter;
