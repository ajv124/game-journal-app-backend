const cloudinary = require('../config/cloudinary')

exports.uploadImages = (files = []) =>
    Promise.all(files.map(file => new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            { folder: 'game-journal' },
            (err, result) => err ? reject(err) : resolve({ url: result.secure_url, publicId: result.public_id })
        ).end(file.buffer)
    })))

exports.deleteImages = (images = []) =>
    Promise.all(
        images
            .filter(img => img && img.publicId)
            .map(img => cloudinary.uploader.destroy(img.publicId))
    )