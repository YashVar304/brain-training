const axios  = require('axios');
const registerCognifitUser = async (token) => {
    try {
        const response = await axios.post(
          `${process.env.TJ_SERVER_URI}/api/v1/userProfiles/cognifit/create-user`,
          {
            password: "cognifit_1234",
          },
          {
            headers: {
              "Authorization": `Bearer ${token}`,
            },
          }
        );
    return response;
}
catch(error){
        console.error(error);
        throw error;
}
}

module.exports = registerCognifitUser;
