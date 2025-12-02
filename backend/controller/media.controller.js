const Media = require("../models/model.cloud");

// get all media
const getAllMedia = async (req, res) => {
  try {
    const media = await Media.find().sort({ createdAt: -1 });
    res.status(200).json(media);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "failed to fetch media" });
  }
};

// get media by id
const getMedia = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await Media.findById(id);

    if (!media) {
      res.status(404).json({ message: "Media Not Found" });
    }
    res.status(200).json(media);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "failed to fetch media" });
  }
};

// post media
const postMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileUrl = req.file.path; // Cloudinary URL
    const fileType = req.file.mimetype.startsWith("video") ? "video" : "image";

    const media = await Media.create({
      url: fileUrl,
      fileType: fileType,
    });

    res.status(201).json({ message: "Media Posted Successfully", media });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    console.error("Error message:", error.message);
    res.status(500).json({ message: "failed to post media", error: error.message });
  }
};


// update media
const updateMedia = async (req, res) => {
  try {
    const { id } = req.params; // get id from url

    // check if media exist
    const media = await Media.findById(id);
    if (!media) {
      res.status(404).json({ message: "Media Not Found" });
    }

    // if a new file is uploaded
    let updatedData = {};
    if (req.file) {
      updatedData.url = req.file.path;
      updatedData.fileType = req.file.mimetype.startsWith("video")
        ? "video"
        : "image";
    }

    // If there are other fields to update from req.body
    updatedData = { ...updatedData, ...req.body };

    const updatedMedia = await Media.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    res.status(200).json({
      message: "media updated successfully",
      media: updatedMedia,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update media" });
  }
};

// delete media
const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    // find media in mongodb
    const media = await Media.findById(id);
    if (!media) {
      res.status(404).json({ message: "Media not found" });
    }

    // delete from cloudinary
    const publicId = media.url.split("/").pop().split(".")[0];
    await cloudinary.uploader.destroy(`uploads/${publicId}`, {
      resource_type: media.fileType,
    });

    // delete from mongodb
    await Media.findByIdAndDelete(id);
    res.status(200).json({ message: "Media Deleted Successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete media" });
  }
};


module.exports = {
    getAllMedia,
    getMedia,
    postMedia,
    updateMedia,
    deleteMedia
}