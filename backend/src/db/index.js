const mongoose = require("mongoose");
const DB_NAME = require("../constants");

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(
      "Connnected to database succesfully",
      connectionInstance.connection.host
    );
  } catch (error) {
    console.log("Failed to connect to database", error.message);
  }
};

module.exports = connectDB;
