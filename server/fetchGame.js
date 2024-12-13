const axios = require('axios');
require('dotenv').config();

async function fetchGame(){
    try{
        const response = await axios.get(`https://api.cognifit.com/programs/tasks?client_id=${process.env.CLIENT_ID}`)
        return response.data;
    }
    catch(err){
        return err.message;
    }
}
async function fetchTraining(){
    try {
        const response = await axios.get(`https://api.cognifit.com/programs/trainings?client_id=${process.env.CLIENT_ID}`)
        return response.data;
    } catch (error) {
        
    }
}
async function getHistoricalSkills (){
    try {
        const response = await axios.get(`https://api.cognifit.com/get-historical-score-and-skills`,
            {
                "client_id":`${process.env.CLIENT_ID}`,
                "client_secret":`${process.env.CLIENT_SECRET}`,
                "user_token":process.env.USER_TOKEN,
                "initial_value":"0",
                "total_points":"50"
            }
        )
        return response.data;
    } catch (error) {
        return error.message;
    }
}

module.exports = {
    fetchGame,
    fetchTraining,
    getHistoricalSkills
}