const mongoose = require("mongoose");

const mongoURI = "mongodb://hackathonAdmin:Hack%40Th0n%232024@moved.edvantalabs.com:27592/hackathon?authSource=hackathon";

const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
