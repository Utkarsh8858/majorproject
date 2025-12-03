const cloudinary = require("cloudinary").v2;
const CloudinaryStorage = require("multer-storage-cloudinary");

const storage = CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "travelbug_DEV",
    allowed_formats: ["jpg", "jpeg", "png"],
  }
});




cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});


module.exports={cloudinary, storage}