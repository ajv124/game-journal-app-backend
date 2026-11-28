const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema({
    timelineId: {
        type: String,
        required: true
    },

    gameId: {
        type: String,
        required: true
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },

    type: {
        type: String,
        enum: [
            "milestone",
            "note",
            "memory",
            "review",
            "achievement",
            "boss"
        ],
        required: true
    },

    title: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now,
        required: true
    },

    content: {
        type: String,
        default: ""
    },

    rating: {
        type: Number,
        min: 1,
        max: 10
    },

    attempts: {
        type: Number,
        min: 1
    },

    images: {
        type: [{ url: String, publicId: String }],
        default: []
    },

    isPublic: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

entrySchema.index({ timelineId: 1 });

module.exports = mongoose.model("entries", entrySchema);
