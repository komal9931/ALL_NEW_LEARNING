// !alternative way to define model using ES6 module syntax
// import  mongoose form "mongoose"
// const userSchema = new mongoose.Schema({});
// export const User = mongoose.model("User", userSchema);

const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema(
//     {
//         username: String,
//         email: String,
//         isActive: Boolean,
//     }
// );
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 20,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      // required: [true,"password is required"],
      minlength: 8,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = new mongoose.model("User", userSchema);
