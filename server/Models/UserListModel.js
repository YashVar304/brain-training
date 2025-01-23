const mongoose = require("mongoose");

const CognifitUserSchema = new mongoose.Schema(
  {
  user_token: { type: String, unique: true, required: true },
  user_email: { type: String, unique: true, required: true },
  user_name: String,
  user_lastname: String,
  user_birthday: String,
  user_sex: Number,
  lastUpdated: { type: Date, default: Date.now },
  });


// Add text index for better search performance
CognifitUserSchema.index({
  user_name: "text",
  user_email: "text",
  user_lastname: "text",
});

module.exports = mongoose.model("CognifitUsers", CognifitUserSchema);
