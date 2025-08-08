const mongoose = require("mongoose");

const user = new mongoose.Schema({});


module.exports = mongoose.model("user", user);