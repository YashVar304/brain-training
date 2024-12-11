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
module.exports = {
    fetchGame,
    fetchTraining
}