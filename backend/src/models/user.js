const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    username: String,
    salt: String,
    hash: String,
    auth: {
    type: Map,
    of: String,
    default: {}
  }
})

module.exports = mongoose.model('User', UserSchema)
