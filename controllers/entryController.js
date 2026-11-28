const entries = require('../models/entryModel')
const { uploadImages, deleteImages } = require('../utils/cloudinaryUtil')

exports.createEntryController = async (req, res) => {
    try {
        const { id } = req.params
        const userId=req.payload.userId
        const { gameId, type, title, date, content, rating, attempts, isPublic} = req.body
        const images = await uploadImages(req.files)
        const newEntry = await entries.create({ timelineId: id, userId, gameId, type, title, date, content, images, rating, attempts, isPublic:isPublic ==='true' })
        res.status(201).json(newEntry)
    } catch (error) {
        console.log(error)
        res.status(500).json("Internal server error")
    }
}

exports.getEntriesController = async (req, res) => {
    try {
        const { id } = req.params
        const allEntries = await entries.find({ timelineId: id })
        res.status(200).json(allEntries)
    } catch (error) {
        console.log(error)
        res.status(500).json("Internal server error")
    }
}

exports.editEntryController = async (req, res) => {
    try {
        const { id } = req.params
        const { gameId, type, title, date, content, rating, attempts, isPublic } = req.body
        const existingIds = JSON.parse(req.body.savedImages || '[]')

        const entry = await entries.findById(id)
        if (!entry) return res.status(404).json("Entry not found")

        const removed = entry.images.filter((img) => !existingIds.includes(img.publicId))
        const existing = entry.images.filter((img) => existingIds.includes(img.publicId))
        const uploaded = await uploadImages(req.files)

        entry.set({
            gameId, type, title, date, content, rating, attempts,
            isPublic: isPublic === 'true',
            images: [...existing, ...uploaded]
        })
        await entry.save()
        await deleteImages(removed.map((img) => img.publicId))

        res.status(200).json(entry)
    } catch (error) {
        console.log(error)
        res.status(500).json("Internal server error")
    }
}

exports.removeEntryController = async (req, res) => {
    try {
        const { id } = req.params
        const deletedEntry = await entries.findByIdAndDelete(id)
        if (!deletedEntry) return res.status(404).json("Entry not found")
        await deleteImages(deletedEntry.images.map((img) => img.publicId))
        res.status(200).json(deletedEntry)
    } catch (error) {
        console.log(error)
        res.status(500).json("Internal server error")
    }
}

exports.getPublicEntriesController = async (req, res) => {
    try {
        const {gameId} = req.body
        const publicEntries = await entries.find({ gameId, isPublic: true }).populate("userId", "username picture").sort({ date: -1 })
        res.status(200).json(publicEntries)
    } catch (error) {
        console.log(error)
        res.status(500).json("Internal server error")
    }
}