const axios = require("axios");
require("dotenv").config();
async function getAccessTokenFromCognifit(token) {
  try {
    const response = await axios.get(
      `${process.env.TJ_SERVER_URI}/api/v1/userProfiles/cognifit/access-token`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    return err.message;
  }
}
module.exports = {
  getAccessTokenFromCognifit,
};
