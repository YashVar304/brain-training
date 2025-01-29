const {
  getAccessTokenFromCognifit,
} = require("../cognifitFunctions/getAccessToken");
const {
  getGamesScoresOnly,
  getAllScoresAndSkills,
  getAssessmentScoresAndUrl,
} = require("../cognifitFunctions/getScores");

const scoreGames = async (req, res, next) => {
  try {
    const scores = await getGamesScoresOnly();

    return res.status(200).json({ scores });
  } catch (err) {
    return res.status(401).json("Some error occurred while fetching results");
  }
};

const userAllScore = async (req, res, next) => {
  const { userId } = req.body;
  try {
    const allHistoricalScores = await getAllScoresAndSkills(userId);
    return res.status(200).json({ allHistoricalScores });
  } catch (err) {
    return res.status(401).json("Some error occurred while fetching results");
  }
};

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    let {access_token} = await getAccessTokenFromCognifit(token);
    console.log(access_token);
    if (access_token) {
      return res.status(200).json({ token: access_token });
    } else {
      return res
        .status(403)
        .json({ message: "Failed to authenticate user for access token" });
    }
  } catch (err) {
    return res
      .status(401)
      .json("Some error occurred while authenticating user on cognifit");
  }
};

const dailyAction = async (req, res, next) => {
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
};

const syncUsers = async (req, res, next) => {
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
};

const searchUser = async (req, res, next) => {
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
};

const assessmentScoreUrl = async (req, res, next) => {
  const { session_id, userId } = req.body;
  try {
    const response = await getAssessmentScoresAndUrl(session_id, userId);
    return res.json(response);
  } catch (err) {
    return res.status(403);
  }
};

module.exports = {
  scoreGames,
  userAllScore,
  authenticate,
  dailyAction,
  syncUsers,
  searchUser,
  assessmentScoreUrl,
};
