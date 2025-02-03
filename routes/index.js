const express = require('express');
const cognifitRouter = require('./cognifitRoutes.js');
const generateCareerFramework = require('../controllers/SkillFrameworkController.js');
const checkCognifitMiddleware = require('../middleware/checkCognifitMiddleware.js');
const resumeRoutes = require("./resume.routes.js")
const jobRouter = require('./jobRoutes.js');
const api = express.Router();

api.use("/auth", checkCognifitMiddleware, cognifitRouter);

api.post("/auth/role-framework", generateCareerFramework);

api.use("/skills/resume", resumeRoutes);


api.use('/jobs', jobRouter)

module.exports = api;
