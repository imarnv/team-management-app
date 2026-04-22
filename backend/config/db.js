const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/teamDB");
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed. Make sure MongoDB is running locally on port 27017.");
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
