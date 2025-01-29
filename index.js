const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const checkAuthMiddleware = require("./middleware/checkAuthMiddelware");
const api = require("./routes");
require("dotenv").config();
const port = process.env.PORT || 4400;
const app = express();
app.use(cors());

app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json("Hello World");
  // registerUser();
});
app.use("/api",checkAuthMiddleware,api)

app.listen(port, () => {
  console.log(` Server is running automatically on port ${port} ✨`);
  connectDB();
});
