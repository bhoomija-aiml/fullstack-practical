const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    gender: { type: String, required: true },
    number: { type: String, required: true },
    password: { type: String, required: true },
    coursesEnrolled: [
        {
            courseName: String
        }
    ]
})

module.exports = mongoose.model('User', userSchema)