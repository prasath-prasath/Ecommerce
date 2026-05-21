const mongoose = require("mongoose");

mongoose.set("strictQuery", false);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      connectTimeoutMS: 10000,
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 10,
    });
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("DB Error:", err.message);
    console.error(err.stack || err);
    process.exit(1);
  }
};

module.exports = connectDB;