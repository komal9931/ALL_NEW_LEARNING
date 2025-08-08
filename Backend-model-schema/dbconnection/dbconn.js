const mongoose = require("mongoose");

const db = async () => {
  // Replace 'your-mongodb-uri' with your actual MongoDB URI
  await mongoose.connect(
    "mongodb+srv://itsmelovezero:pit6ElvqKcnSVbVr@cluster0.ygjo9ps.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  );
};
module.exports = db;
