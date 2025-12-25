const mongoose = require('mongoose')

const ArticleSchema = new mongoose.Schema({
    pid: Number,
    author: String,
    text: String,
    image: String,
    date: Date,
    comments: [
        {
            commentId: Number,
            author: String,
            text: String,
            date: Date
        }
    ]
})

module.exports = mongoose.model('Article', ArticleSchema)
