const url =
  "mongodb+srv://felixsystem2:5KALMUfuTAZaKmjZ@cluster0.peslz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const mongoose = require("mongoose");
const dbconn = async () => {
  await mongoose.connect(url);
};
module.exports = dbconn;
