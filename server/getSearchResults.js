const { CognifitUsers } = require('./Models/UserListModel');
const axios = require('axios');
require('dotenv').config();
 async function syncUsersFromCognifit() {
  try{
    const response = await axios.post(`https://api.cognifit.com/get-users-list`, {
        "client_id":process.env.CLIENT_ID,
        "client_secret":process.env.CLIENT_SECRET,
    });
  const users = response.data.userAccounts;

  const operations = users.map((user) => ({
     updateOne: {
       filter: { cognifit_id: user.id },
       update: {
         $set: {
           ...user,
           lastUpdated: new Date()
         },
       },
       upsert: true,
     },
   }));

  await CognifitUsers.bulkWrite(operations);
    console.log('Users synced successfully');
    } catch (error) {
        console.error('Error syncing users:', error);
        throw error;
    }
  
}
 async function getSearchResults(query) {
  try {
     const lastUser = await CognifitUsers.findOne().sort({ lastUpdated: -1 });
     if (!lastUser || Date.now() - lastUser.lastUpdated > SYNC_INTERVAL) {
       await syncUsersFromCognifit();
     }
      const filteredUsers = await CognifitUsers.find({
        $or: [
          { user_email: { $regex: query, $options: "i" } },
          { user_name: { $regex: query, $options: "i" } },
          { user_lastname: { $regex: query, $options: "i" } },
        ],
      })
        .select("-user_token") 
      .limit(50);
    return {success:true,data:filteredUsers}
  } catch (error) {
    console.error('Error searching for users:', error);
    throw error;
  }
}
module.exports = { getSearchResults,  syncUsersFromCognifit };
