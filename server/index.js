const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/db");
const userRoutes = require("./Routes/userRoutes");
const generateCareerFramework = require("./Controllers/SkillFrameworkController");
const cognifitRouter=require('./Routes/cognifitRoutes');
const resumeRoutes = require("./Routes/resume.routes.js")
require("dotenv").config();

const port = process.env.PORT || 4400;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.get("/", (req, res) => {
  res.status(200).json("Hello World");
  // registerUser();
});

app.use('/api/skills/resume', resumeRoutes);

app.use("/api",cognifitRouter)
app.post("/api/auth/role-framework", generateCareerFramework);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDB();
});
