const mongoose = require('mongoose')

const MediaSchema = mongoose.Schema({
    url: {
        type: String,
        required: true
    },
    fileType: {
        type: String,
        enum: ['image', 'video'],
        required: true
    },
},
    {timestamps: true
});

// create the model
const Media = mongoose.model('Media', MediaSchema);

// export it
module.exports = Media;