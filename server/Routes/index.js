const express = require("express");
const cognifitRouter = require("./cognifitRoutes");
const generateCareerFramework = require("../Controllers/SkillFrameworkController");
const checkCognifitMiddleware = require("../middleware/checkCognifitMiddleware");
const resumeRoutes = require("../Routes/resume.routes.js");
const api = express.Router();

api.use("/auth", checkCognifitMiddleware, cognifitRouter);

api.post("/auth/role-framework", generateCareerFramework);

api.use("/skills/resume", resumeRoutes);

module.exports = api;
