const mongoose = require('mongoose')

const ProfileSchema = new mongoose.Schema({
    username: String,
    display:String,
    headline: String,
    email: String,
    dob: String,
    phone: String,
    zipcode: String,
    avatar: { type: String, default: "" },
    following: [String]
})

module.exports = mongoose.model('Profile', ProfileSchema)
