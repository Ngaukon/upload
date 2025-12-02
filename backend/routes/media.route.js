const express = require('express');
const Router = express.Router();
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;
const { getAllMedia, getMedia, postMedia, updateMedia, deleteMedia } = require('../controller/media.controller')

// Multer + Cloudinary setup
const storage = new CloudinaryStorage({
  cloudinary,
  params: { folder: "uploads", resource_type: "auto" },
  options: { timeout: 60000 }
});
const upload = multer({ storage });

// get all media
Router.get('/', getAllMedia);

// get single media
Router.get('/:id', getMedia);

// post media
// routes/media.route.js
Router.post('/', (req, res, next) => {
  upload.single("file")(req, res, function (err) {
    if (err) {
      console.error("MULTER/CLOUDINARY ERROR:", err);
      return res.status(500).json({ message: "Upload failed", error: err.message });
    }
    next(); // call postMedia
  });
}, postMedia);


// update media
Router.patch('/:id', upload.single("file"), updateMedia);

// delete media
Router.delete('/:id', upload.single("file"), deleteMedia);

module.exports = Router;