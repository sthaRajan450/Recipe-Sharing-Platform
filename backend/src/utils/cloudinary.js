const cloudinary = require("cloudinary").v2;
const fs = require("fs");
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

const uploadOnCloudinary = async (localFilePath) => {
  if (!localFilePath) return null;
  try {
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    console.log(
      "File is uploaded to cloudinary successfully",
      response.secure_url
    );
    fs.unlinkSync(localFilePath);
    return response.secure_url;
  } catch (error) {
    console.log("Failed to upload file on cloudinary", error);
    return null;
  }
};

module.exports = uploadOnCloudinary;
