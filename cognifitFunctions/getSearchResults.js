const CognifitUsers = require('./Models/UserListModel');
const User = require("./Models/userModel");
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
       filter: { user_email: user.user_email },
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
     const matchedUsers = await Promise.all(
       filteredUsers.map(async (cognifitUser) => {
         const dbUser = await User.findOne({ email: cognifitUser.user_email });
         return {
           ...cognifitUser.toObject(),
           dbUser: dbUser ? dbUser.toObject() : null,
           isUserRegistered: !!dbUser,
           isFriend:isFriend
         };
       })
     );
    return {success:true,data:matchedUsers}
  } catch (error) {
    console.error('Error searching for users:', error);
    throw error;
  }
}
module.exports = { getSearchResults,  syncUsersFromCognifit };
