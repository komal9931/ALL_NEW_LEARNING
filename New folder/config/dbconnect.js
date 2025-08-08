const mongoose = require("mongoose");

const dbconnect = async () => {
  await mongoose.connect(process.env.MongoDB_URL);
};
module.exports = dbconnect;
