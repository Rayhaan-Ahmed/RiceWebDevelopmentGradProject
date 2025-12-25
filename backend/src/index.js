const express = require('express')
const bodyParser = require('body-parser')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const connectDB = require('./db')
const routes = require('.')
const session = require('express-session')
const passport = require('passport')
require('dotenv').config()

const app = express()
const { authModule } = require('./auth')

app.use(cors({
    origin: ['http://localhost:5173', 'https://ignilsite.surge.sh'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

app.options('*', cors());

app.use(bodyParser.json())
app.use(cookieParser())


app.use(
    session({
        secret: process.env.SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            sameSite: "none",
            secure: true
        }
    })
);


app.use(passport.initialize())
app.use(passport.session())

if (process.env.NODE_ENV !== 'test') {
    connectDB()
}

app.get('/', (req, res) => {
  res.send('Ignil server is running');
});


authModule(app)
require('./profile')(app)
require('./articles')(app)
require('./following')(app)

if (process.env.NODE_ENV !== 'test') {
    const port = process.env.PORT || 3000
    app.listen(port, () => console.log(`Server running on ${port}`))
}

module.exports = app
