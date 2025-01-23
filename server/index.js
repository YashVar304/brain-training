const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/db");
const checkAuthMiddleware = require("./middleware/checkAuthMiddelware");
const api = require("./Routes");
const generateCareerFramework = require("./Controllers/SkillFrameworkController");
const resumeRoutes = require("./Routes/resume.routes.js")
require("dotenv").config();

const port = process.env.PORT || 4400;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json("Hello World");
  // registerUser();
});
app.use("/api",checkAuthMiddleware,api)
app.use('/api/skills/resume',checkAuthMiddleware, resumeRoutes);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDB();
});
