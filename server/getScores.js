require('dotenv').config();
const axios = require('axios');

async function getAllScoresAndSkills(){
  const response = await axios.post('https://api.cognifit.com/get-historical-score-and-skills',{
    "client_id":process.env.CLIENT_ID,
    "client_secret":process.env.CLIENT_SECRET,
    "user_token":process.env.USER_TOKEN
  })
  return response.data;
}

async function getGamesScoresOnly() {
  const response = await axios.post('https://api.cognifit.com/get-historical-played-games', {
    "client_id":process.env.CLIENT_ID,
    "client_secret":process.env.CLIENT_SECRET,
    "user_token":process.env.USER_TOKEN
  })
  return response.data;
}

async function getAssessmentScoresAndUrl(sessionId){
  const valuesResponse = await axios.post('https://api.cognifit.com/user-info/get-assessment-values', {
    "client_id":process.env.CLIENT_ID,
    "client_secret":process.env.CLIENT_SECRET,
    "user_token": process.env.USER_TOKEN,
    "session_id":sessionId
  })
  const urlResponse = await axios.post('https://api.cognifit.com/user-info/get-assessment-report-url', {
    "client_id":process.env.CLIENT_ID,
    "client_secret":process.env.CLIENT_SECRET,
    "user_token": process.env.USER_TOKEN,
    "session_id":sessionId
  })
  return {
    values: valuesResponse.data,
    url:urlResponse.data
  };
}
module.exports = { getAllScoresAndSkills,getGamesScoresOnly, getAssessmentScoresAndUrl};