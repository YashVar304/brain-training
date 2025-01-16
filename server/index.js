const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/db");
const userRoutes = require("./Routes/userRoutes");
const generateCareerFramework = require("./Controllers/SkillFrameworkController");
const { getAccessTokenFromCognifit } = require("./getAccessToken");
const { getSearchResults } = require("./getSearchResults");
const {
  getGamesScoresOnly,
  getAllScoresAndSkills,
  getAssessmentScoresAndUrl,
} = require("./getScores");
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

app.get("/api/auth/scores-games", async (req, res) => {
  try {
    const scores = await getGamesScoresOnly();

    return res.status(200).json({ scores });
  } catch (err) {
    return res.status(401).json("Some error occurred while fetching results");
  }
});
app.post("/api/auth/all-scores", async (req, res) => {
  const { userId } = req.body;
  try {
    const allHistoricalScores = await getAllScoresAndSkills(userId);
    return res.status(200).json({ allHistoricalScores });
  } catch (err) {
    return res.status(401).json("Some error occurred while fetching results");
  }
});
app.get("/api/auth/authenticate", async (req, res) => {
  let token = await getAccessTokenFromCognifit();
  if (token) {
    return res.status(200).json({ token: token });
  } else {
    return res.status(403);
  }
});

app.post("/daily-action", async (req, res) => {
  try {
    const userId = req.body.userId;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const streak = await updateStreak(userId);
    res.json({ message: "Streak updated successfully", streak });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "An error occurred while updating the streak" });
  }
});
app.get("/api/sync-users", async (req, res) => {
  try {
    const { query } = req.query;
    const results = await getSearchResults(query);
    return res.status(200).json({ success: true, data: results });
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: "An error occurred while searching for users",
    });
  }
});
app.get("/api/search", async (req, res) => {
  try {
    const { query } = req.query;
    const results = await getSearchResults(query);
    return res.status(200).json(results);
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: "An error occurred while searching for users",
    });
  }
});
app.post("/api/auth/assessment-scores-and-url", async (req, res) => {
  const { session_id, userId } = req.body;
  try {
    const response = await getAssessmentScoresAndUrl(session_id, userId);
    return res.json(response);
  } catch (err) {
    return res.status(403);
  }
});

app.post("/api/auth/role-framework", generateCareerFramework);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDB();
});
