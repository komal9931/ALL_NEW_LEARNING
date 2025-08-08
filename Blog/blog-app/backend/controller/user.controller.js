// controllers/user.controller.js

import { User } from "../models/user.model.js";
import { v2 as cloudinary } from "cloudinary";
import bcrypt from "bcryptjs";
import createTokenAndSaveCookies from "../jwt/AuthToken.js";

// Helper: Send error response
const sendError = (res, status, message) => {
  return res.status(status).json({ success: false, message });
};

// Helper: Send success response
const sendSuccess = (res, status, data) => {
  return res.status(status).json({ success: true, ...data });
};

export const register = async (req, res) => {
  try {
    const { email, name, password, phone, education, role } = req.body;

    // Validate fields
    if (!email || !name || !password || !phone || !education || !role) {
      return sendError(res, 400, "Please fill all required fields.");
    }

    if (!req.files || !req.files.photo) {
      return sendError(res, 400, "User photo is required.");
    }

    const { photo } = req.files;
    const allowedFormats = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedFormats.includes(photo.mimetype)) {
      return sendError(
        res,
        400,
        "Invalid photo format. Only JPG, PNG, and WEBP are allowed."
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendError(res, 400, "User already exists with this email.");
    }

    // Upload photo to Cloudinary
    const cloudinaryResponse = await cloudinary.uploader.upload(
      photo.tempFilePath
    );
    if (!cloudinaryResponse || cloudinaryResponse.error) {
      console.error(cloudinaryResponse.error);
      return sendError(res, 500, "Photo upload failed.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({
      email,
      name,
      password: hashedPassword,
      phone,
      education,
      role,
      photo: {
        public_id: cloudinaryResponse.public_id,
        url: cloudinaryResponse.secure_url,
      },
    });

    await newUser.save();

    // Create token and send response
    const token = await createTokenAndSaveCookies(newUser._id, res);

    return sendSuccess(res, 201, {
      message: "User registered successfully.",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        education: newUser.education,
        avatar: newUser.photo?.url,
        createdOn: newUser.createdOn,
      },
      token,
    });
  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error.");
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return sendError(res, 400, "Please fill all required fields.");
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return sendError(res, 400, "Invalid email or password.");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendError(res, 400, "Invalid email or password.");
    }

    if (user.role !== role) {
      return sendError(res, 400, `Given role '${role}' not found.`);
    }

    const token = await createTokenAndSaveCookies(user._id, res);

    return sendSuccess(res, 200, {
      message: "User logged in successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error.");
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("jwt");
    return sendSuccess(res, 200, { message: "User logged out successfully." });
  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error.");
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const user = req.user;
    return sendSuccess(res, 200, { user });
  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error.");
  }
};

export const getAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: "admin" });
    return sendSuccess(res, 200, { admins });
  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error.");
  }
};
