const mongoose = require('mongoose');

const AnimeSchema = new mongoose.Schema(
    {
    title: { type: String, required: true },
    genres: { type: [String], required: true },
    status: { type: String },
    language: { type: String },
    image: { type: String },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

module.exports = mongoose.model('Anime', AnimeSchema);

