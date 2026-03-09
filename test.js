const mongoose = require("mongoose");
require("dotenv").config();

console.log("Testing MongoDB connection...");
console.log("URI:", process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:");
    console.error(err);
    process.exit(1);
  });