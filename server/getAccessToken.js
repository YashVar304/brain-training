const axios = require('axios');
require('dotenv').config();
async function getAccessTokenFromCognifit(){
    try{
    const response = await axios.post('https://api.cognifit.com/issue-access-token',{
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        user_token:process.env.USER_TOKEN
    })
    return response.data;
}
catch(err){
    return err.message;
}
}
module.exports = {
    getAccessTokenFromCognifit
}