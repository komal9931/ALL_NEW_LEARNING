const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const userSchema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: [true, "First name is required"],
      minLength: [3, "First name must be at least 3 characters"],
      maxLength: [20, "First name must not exceed 20 characters"],
      trim: true,
    },
    lastname: {
      type: String,
    },
    email: {
      type: String,
      required: true, // Make email required
      unique: true, // Enforce uniqueness at MongoDB level
      lowercase: true, // Ensure email is stored in lowercase
      trim: true, // Remove spaces from email
      validate: {
        validator: (value) => validator.isEmail(value), // Validate that it's a proper email
        message: (props) => `Invalid email address: ${props.value}`, // Error message for invalid email
      },
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      validate: {
        validator: (value) => validator.isStrongPassword(value),
        message: (props) => `Enter a strong password: ${props.value}`,
      },
    },
    dob: {
      type: String,
      default: Date,
    },
    phone: {
      type: Number,
    },

    role: {
      type: String,
      enum: ["user", "admin", "trainer"],
      default: "user",
    },
    gender: {
      type: String,
    },
    photourl: {
      type: String,
      default:
        "https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o=",
    },
    hobbies: {
      type: [String],
      enum: ["reading", "painting", "dancing", "pickle"],
      default: [],
    },
    about: {
      type: String,
      default: "i am develper and trainier",
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  {
    timeseries: true,
  }
);

userSchema.methods.getJWT = async function () {
  console.log(this._id);
  return jwt.sign(
    { _id: this._id },
    process.env.JWT_SECRET, // 🔐 From .env
    {
      expiresIn: process.env.JWT_EXPIRE || "7d", // optional
    }
  );
};

module.exports = mongoose.model("User", userSchema);
