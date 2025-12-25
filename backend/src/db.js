const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async () => {
    const uri = process.env.NODE_ENV === 'test'
        ? process.env.TEST_MONGO_URI
        : process.env.MONGO_URI

    if (!uri) {
        console.error("No Mongo URI found.")
        process.exit(1)
    }

    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        })
        console.log(`Connected to MongoDB: ${uri}`)
    } catch (err) {
        console.error("MongoDB connection error:", err)
        process.exit(1)
    }
}

module.exports = connectDB
