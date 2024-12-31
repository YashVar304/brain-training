const express = require('express');
const cors = require('cors')


const connectDB = require("../server/profileIQdataCollection/Config/db");
const userRoutes = require("../server/profileIQdataCollection/Routes/usrerRoutes");
const {getAccessTokenFromCognifit} = require('./getAccessToken');
const {getGamesScoresOnly, getAllScoresAndSkills, getAssessmentScoresAndUrl} = require('./getScores');
require('dotenv').config();



const port = process.env.PORT || 4400;
const app = express();
app.use(express.json());
connectDB();
app.use('/api', userRoutes);







// Apply CORS middleware before other middleware and routes
app.use(cors());
app.get('/', (req, res) => {
    res.status(200).json('Hello World');
    // registerUser();
});

app.get('/api/auth/scores-games', async (req, res) => {
  try {
    const scores = await getGamesScoresOnly();

    return res.status(200).json({ scores });
  }
  catch (err) {
     return res.status(401).json('Some error occurred while fetching results')
    }
})
app.get('/api/auth/all-scores', async (req, res) => {
  try {
    const allHistoricalScores = await getAllScoresAndSkills();
    return res.status(200).json({ allHistoricalScores });
  } catch (err) {
     return res.status(401).json('Some error occurred while fetching results')
    }
})
app.get('/api/auth/authenticate',async(req,res)=>{
  let token = await getAccessTokenFromCognifit();
  if(token){
  return res.status(200).json({token:token});
  } else {
    return res.status(403);
  }
})

app.post('/daily-action', async (req, res) => {
  try {
    const userId = req.body.userId; // Assuming user ID is sent in the request body

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const streak = await updateStreak(userId);
    res.json({ message: 'Streak updated successfully', streak });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while updating the streak' });
  }
})

app.post('/api/auth/assessment-scores-and-url', async (req, res) => {
  const { session_id } = req.body;
  try {
    const response = await getAssessmentScoresAndUrl(session_id);
    return res.json(response);
  }
  catch (err) {
    return res.status(403);
  }
})
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})
