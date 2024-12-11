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
  console.log(process.env.CLIENT_ID, process.env.CLIENT_SECRET, process.env.USER_TOKEN);
  return response.data;
}
module.exports = { getAllScoresAndSkills,getGamesScoresOnly};