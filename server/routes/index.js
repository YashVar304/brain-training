const express = require('express');
const cognifitRouter = require('./cognifitRoutes.js');
const generateCareerFramework = require('../controllers/SkillFrameworkController.js');
const checkCognifitMiddleware = require('../middleware/checkCognifitMiddleware.js');
const resumeRoutes = require("./resume.routes.js")
const api = express.Router();

api.use('/cognifit', checkCognifitMiddleware, cognifitRouter)

api.post("/role-framework",generateCareerFramework)

api.use("/skills/resume", resumeRoutes)

module.exports = api;
