const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const getRouter = require('./routes/media.route');
const cloudinary = require('cloudinary').v2;


dotenv.config();

const app = express();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// middleware
app.use(cors()); // allows cross-origin from react
app.use(express.json()); // parse incoming json bodies

// routes
app.use('/api/media', getRouter)

// connections
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI


// database connection and Server connection
mongoose.connect(MONGO_URI)
.then(() => {
  console.log("Database Connected Succesfully...")
  app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
});
}) .catch((err) => {
  console.log(err)
});