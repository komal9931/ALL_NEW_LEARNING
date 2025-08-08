const url =
  "mongodb+srv://pankaj1234kashyap:qcSL0B17m7wcrcaG@cluster0.leeoz3p.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const data = require("../data.json");
const mongoose = require("mongoose");
const dbconnection = async () => {
  await mongoose.connect(url);
};
module.exports = dbconnection;
