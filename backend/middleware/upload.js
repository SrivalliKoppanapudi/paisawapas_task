const multer = require('multer');
const  cloudinary  = require('../config/cloudinary');
const fs = require('fs');

// configure multer (store temp files locally)
const upload = multer({ dest: 'uploads/' });

const uploadToCloudinary = async (filePath) => {
  try {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File does not exist: ${filePath}`);
    }

    console.log("Uploading file:", filePath);

    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'products',
      allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
      transformation: [{ width: 1200, height: 1200, crop: 'limit' }]
    });

    console.log("Upload complete:", result.secure_url);

    fs.unlinkSync(filePath);
    return result.secure_url;
  } catch (err) {
    console.error("Cloudinary upload failed:", err);
    throw err;
  }
};


module.exports = { upload, uploadToCloudinary };
