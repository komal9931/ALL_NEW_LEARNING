const User = require("../models/userSchem");
const bcrypt = require("bcrypt");
const ErrorHandler = require("../utils/ErrorHandle");
const registerUser = async (req, res, next) => {
  // console.log(req.body);
  //   const user = new User({
  //     firstname: "Kohli",
  //     lastname: "kumar",
  //     email: "kohlis@gmail.com",
  //     password: "kohli@",
  //     // dob: "10-02-1999",
  //     phone: 82342384237,
  //   });

  try {
    const {
      firstname,
      lastname,
      email,
      password,
      gender,
      photourl,
      dob,
      phone,
      role,
      about,
      hobbies,
    } = req.body;
    // Check if the email already exists in the database
    const existingUser = await User.findOne({ email: req.body.email });

    if (existingUser) {
      // If the email already exists, return a 400 error with a custom message
      // return res.status(400).json({ message: "Email already exists" });
      return next(new ErrorHandler("Email already exists", 400));
    }

    // hash the password
    const hashedpassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstname,
      lastname,
      email,
      password: hashedpassword,
      gender,
      photourl,
      dob,
      phone,
      role,
      about,
      hobbies,
    });
    //   const user
    const data = await user.save();

    const token = await user.getJWT();
    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
    });

    res.json({
      sucess: true,
      message: "user created successfully",
      token,
      data: {
        id: user._id,
        firstname: user.firstname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    // if (error.code === 11000) {
    //     return res.send("Email already present");
    //   }
    //   next(error);
    // }
    // Handle specific error for duplicate email
    // if (error.code === 11000) {
    //   return res.status(400).json({ message: "Email already present" });
    // }

    // Pass other errors to the next middleware
    // next(error);
    // Check if the error is a validation error
    // if (error.name === "ValidationError") {
    //   // Loop through all the validation errors and format the response
    //   const errorMessages = Object.values(error.errors).map(
    //     (err) => err.message
    //   );

    //   return res.status(400).json({
    //     message: "Validation failed",
    //     errors: errorMessages,
    //   });
    // }

    // Check if the error is a duplicate key error (MongoDB unique constraint violation)
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Pass other errors to the next middleware
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return next(new ErrorHandler("please enter email password", 400));
    }
    const user = await User.findOne({ email });

    // comapre password using bcryt
    const ispasswordMatched = await bcrypt.compare(password, user.password);
    if (!ispasswordMatched) {
      return next(new ErrorHandler("Invalid email or password", 401));
    }

    const token = await user.getJWT();
    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000), //8 hours
      httpOnly: true,
    });

    res.json({
      message: "User Login Successfull",
      token,
      user: {
        id: user._id,
        firstname: user.firstname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
    });

    res.status(200).json({
      sucess: true,
      message: "user logout successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  logout,
};
