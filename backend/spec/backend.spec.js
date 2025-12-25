// spec/backend.spec.js
const axios = require('axios')
const { wrapper } = require('axios-cookiejar-support')
const tough = require('tough-cookie')
const mongoose = require('mongoose')

const User = require('../src/models/user')
const Profile = require('../src/models/profile')
const Article = require('../src/models/articles')
require('dotenv').config()

const app = require('../src/index.js')

let server
const BASE_URL = 'http://localhost:3000'

describe("Backend server tests", function () {

    process.env.NODE_ENV = "test"
    console.log("TEST MODE - MONGO_URI_TEST:", process.env.MONGO_URI_TEST)

    const cookieJar = new tough.CookieJar()
    const client = wrapper(axios.create({ jar: cookieJar, withCredentials: true }))

    const username = "testUser" + Math.floor(Math.random() * 100000)
    const password = "123"
    let initialArticles = 0
    //setups and takedowns
    beforeAll(async function () {


        await mongoose.connect(process.env.MONGO_URI_TEST, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        })
        await User.deleteMany({})
        await Profile.deleteMany({})
        await Article.deleteMany({})

        server = app.listen(3000, () => {
            console.log("Test server started on port 3000")
        })
    })

    afterAll(async function () {
        await mongoose.connection.dropDatabase()
        await mongoose.disconnect()
        server.close()
    })

    it("should register a new user", async function () {
        const res = await client.post(`${BASE_URL}/register`, {
            username,
            display: "Apple",
            email: "test@test.com",
            dob: "01012000",
            phone: "123-456-7890",
            zipcode: "12345",
            password
        })
        expect(res.status).toBe(200)
        expect(res.data.username).toBe(username)
        expect(res.data.result).toBe("success")
    })

    it("should log in the user", async function () {
        const res = await client.post(`${BASE_URL}/login`, { username, password })
        expect(res.status).toBe(200)
        expect(res.data.username).toBe(username)
        expect(res.data.result).toBe("success")
    })

    it("should get articles (initially empty)", async function () {
        const res = await client.get(`${BASE_URL}/articles`)
        expect(res.status).toBe(200)
        expect(Array.isArray(res.data.articles)).toBe(true)
        expect(res.data.articles.length).toBe(0)
        initialArticles = res.data.articles.length
    })

    it("should post a new article", async function () {
        const res = await client.post(`${BASE_URL}/article`, { text: "Hello test article!" })
        expect(res.status).toBe(200)
        expect(Array.isArray(res.data.articles)).toBe(true)
        expect(res.data.articles.length).toBe(initialArticles + 1)

        const newArticle = res.data.articles[res.data.articles.length - 1]
        expect(newArticle.text).toBe("Hello test article!")
        expect(newArticle.author).toBe(username)
    })

    it("should update the user's headline", async function () {
        const res = await client.put(`${BASE_URL}/headline`, { headline: "NewTestHeadline" })
        expect(res.status).toBe(200)
        expect(res.data.username).toBe(username)
        expect(res.data.headline).toBe("NewTestHeadline")
    })

    it("should log out the user", async function () {
        const res = await client.put(`${BASE_URL}/logout`)
        expect(res.status).toBe(200)
    })
})
