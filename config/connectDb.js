const mongoose = require("mongoose");
const colors = require("colors");

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(
      `MongoDB Connected: ${conn.connection.host}`.bgGreen.white
    );
  } catch (err) {
    console.error(err.message.bgRed.white);
    process.exit(1); // stop app if DB fails
  }
};

module.exports = connectDb;
