// // const { v2 as cloudinary } = require("cloudinary")
// import { v2 as cloudinary } from "cloudinary";
// const fs = require("fs");

// cloudinary.config({
//   cloud_name: "dzd51y5j5",
//   api_key: "491362556961954",
//   api_secret: "abcdef",
// });

// const uploadOnCloudinary = async (localFilePath) => {
//   try {
//     if (!localFilePath) return null;
//     const result = await cloudinary.v2.uploader.upload(localFilePath, {
//       // folder: "your_folder_name",
//       // use_filename: true,
//       resource_type: "auto",
//     });
//     console.log("file is uploaded on cloudinary", result.url);
//     return result;
//   } catch (error) {
//     fs.unlinkSync(localFilePath);
//     return null;
//   }
// };

// module.exports = uploadOnCloudinary;
 
const { v2: cloudinary } = require("cloudinary");
const fs = require("fs");

// Cloudinary configuration
cloudinary.config({
  cloud_name: "dzd51y5j5",
  api_key: "491362556961954",
  api_secret: "abcdef", // 🔐 move to .env in production
});

// Upload function
const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const result = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    console.log("File uploaded to Cloudinary:", result.url);

    // Optionally delete the local file after upload
    fs.unlinkSync(localFilePath);

    return result;
  } catch (error) {
    console.error("Upload error:", error);
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath); // delete local file on error
    }
    return null;
  }
};

module.exports = uploadOnCloudinary;
