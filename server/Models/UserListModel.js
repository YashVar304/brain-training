const mongoose = require("mongoose");

const CognifitUserSchema = new mongoose.Schema({
  user_token: { type: String, unique: true, required: true },
  user_email: String,
  user_name: String,
  user_lastname: String,
  user_birthday: String,
  user_sex: Number,
  lastUpdated: { type: Date, default: Date.now }
});
// Add text index for better search performance
CognifitUserSchema.index({ name: "text", email: "text", username: "text" });

module.exports = mongoose.model("CognifitUsers", CognifitUserSchema);
