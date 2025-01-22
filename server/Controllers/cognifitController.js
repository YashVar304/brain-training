
const { getAccessTokenFromCognifit } = require("../getAccessToken");
const { getSearchResults } = require("../getSearchResults");

const {
  getGamesScoresOnly,
  getAllScoresAndSkills,
  getAssessmentScoresAndUrl,
} = require("../getScores");

const scoreGames=async (req, res, next) => {
    try {
        const scores = await getGamesScoresOnly();
    
        return res.status(200).json({ scores });
      } catch (err) {
        return res.status(401).json("Some error occurred while fetching results");
      }
}

const userAllScore=async (req, res, next) =>{
    const { userId } = req.body;
  try {
    const allHistoricalScores = await getAllScoresAndSkills(userId);
    return res.status(200).json({ allHistoricalScores });
  } catch (err) {
    return res.status(401).json("Some error occurred while fetching results");
  }
}

const authenticate=async (req, res, next) =>{
    let token = await getAccessTokenFromCognifit();
    if (token) {
      return res.status(200).json({ token: token });
    } else {
      return res.status(403);
}
}

const dailyAction=async (req, res, next) =>{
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
}

const syncUsers=async (req, res, next) =>{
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
}

const searchUser=async (req, res, next) =>{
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
}

const assessmentScoreUrl=async (req, res, next) =>{
    const { session_id, userId } = req.body;
    try {
      const response = await getAssessmentScoresAndUrl(session_id, userId);
      return res.json(response);
    } catch (err) {
      return res.status(403);
    }
}

module.exports={scoreGames,userAllScore,authenticate,dailyAction,syncUsers,searchUser,assessmentScoreUrl}