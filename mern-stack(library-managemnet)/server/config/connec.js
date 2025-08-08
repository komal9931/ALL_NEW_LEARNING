const mongoose = require("mongoose");

const dbconnect = async () => {
  await mongoose.connect(process.env.mongo_url);
};
module.exports = dbconnect;
