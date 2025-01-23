const express = require('express');
const cognifitRouter = require('./cognifitRoutes');
const generateCareerFramework = require('../Controllers/SkillFrameworkController');
const checkCognifitMiddleware = require('../middleware/checkCognifitMiddleware');
const api = express.Router();

api.use('/cognifit', checkCognifitMiddleware, cognifitRouter)

api.post("/role-framework",generateCareerFramework)

module.exports = api;
