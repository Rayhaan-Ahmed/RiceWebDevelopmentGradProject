// auth.js
const md5 = require('md5')
const mongoose = require('mongoose')
require('dotenv').config()
const passport = require('passport')
const GoogleStrategy = require('passport-google-oauth20').Strategy

// Mongo Models
const User = require('./models/user')
const Profile = require('./models/profile')

const sessionUser = {}
const cookieKey = 'sid'
const secret = process.env.SECRET || 'change-me'


const isLoggedIn = async (req, res, next) => {

    if (req.user && req.user.username) {
        const username = req.user.username
        const profileRecord = await Profile.findOne({ username })
        if (!profileRecord) {
            return res.status(401).send({ error: "Invalid session" })
        }
        req.user = {
            username,
            following: profileRecord.following || []
        }
        return next()
    }

    // login
    const sid = req.cookies[cookieKey]
    if (!sid || !sessionUser[sid]) {
        return res.status(401).send({ error: "Not logged in" })
    }

    const username = sessionUser[sid].username
    const userRecord = await User.findOne({ username })
    const profileRecord = await Profile.findOne({ username })
    if (!userRecord || !profileRecord) {
        return res.status(401).send({ error: "Invalid session" })
    }
    req.user = {
        username,
        following: profileRecord.following || []
    }
    next()
}

//Passport Google Strategy Setup
passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "https://ignilserver-4605159ac428.herokuapp.com/auth/google/callback"
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const googleId = profile.id;
                const email = profile.emails?.[0]?.value;
                const displayName = profile.displayName;

                let user = await User.findOne({ [`auth.google`]: googleId });


                if (!user && email) {
                    user = await User.findOne({ username: email });
                }


                if (!user) {
                    const emailLocal = email ? email.split("@")[0] : `user_${googleId}`;
                    const sanitized = emailLocal.replace(/[^a-zA-Z0-9_-]/g, "_");
                    const username = `google_${sanitized}`;
                    let exists = await User.findOne({ username });
                    let counter = 1;
                    while (exists) {
                        username = `google_${sanitized}${counter}`;
                        counter++;
                        exists = await User.findOne({ username });
                    }

                    user = new User({
                        username,
                        salt: "",
                        hash: "",
                        auth: { google: googleId }
                    });
                    await user.save();

                    // Create associated profile
                    const newProfile = new Profile({
                        username,
                        display: displayName,
                        email,
                        headline: "Google user",
                        dob: "",
                        phone: "",
                        zipcode: "",
                        avatar: profile.photos?.[0]?.value || "",
                        following: []
                    });
                    await newProfile.save();
                }

                return done(null, user);
            } catch (err) {
                return done(err);
            }
        }
    )
);




async function mergeProfilesFollowings(targetUsername, sourceUsername) {
    const tgt = await Profile.findOne({ username: targetUsername })
    const src = await Profile.findOne({ username: sourceUsername })
    if (!tgt || !src) return
    const merged = Array.from(new Set([...(tgt.following || []), ...(src.following || [])]))
    tgt.following = merged
    await tgt.save()
}

const authModule = app => {
    passport.serializeUser((user, done) => {
    done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
});
    // return user info
    app.get('/me', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const profile = await Profile.findOne({ username })
        res.send({
            username,
            following: profile?.following || []
        })
    });

    app.post('/register', async (req, res) => {
        const { username, password, email, dob, phone, zipcode, display } = req.body

        if (!username || !password || !email || !dob || !phone || !zipcode || !display) {
            return res.status(400).send({ error: "form not filled completely" })
        }

        // Check if user already exists
        const existing = await User.findOne({ username })
        if (existing) return res.status(409).send({ error: "user already exists" })

        // Create salt + hash
        const salt = md5(username + Date.now())
        const hash = md5(password + salt)

        // Save user to MongoDB
        const newUser = new User({ username, salt, hash, auth: {} })
        await newUser.save()

        // Save default profile
        const newProfile = new Profile({
            username,
            display,
            headline: "Waiting for Something to Happen?",
            email,
            dob,
            phone,
            zipcode,
            following: []
        })
        await newProfile.save()

        // Auto-login (custom session cookie)
        const sessionKey = md5(secret + Date.now() + username)
        sessionUser[sessionKey] = { username }

        res.cookie(cookieKey, sessionKey, {
            maxAge: 3600 * 1000,
            httpOnly: true,
            sameSite: 'None',
            secure: process.env.NODE_ENV === 'production'
        })

        res.send({ username, result: "success" })
    })

    app.post('/login', async (req, res) => {
        const { username, password } = req.body
        if (!username || !password) return res.status(400).send({ error: "username and password required" })

        const userObj = await User.findOne({ username })
        if (!userObj) return res.status(401).send({ error: "user not found" })


        if (!userObj.salt || !userObj.hash) {
            return res.status(401).send({ error: "account uses third-party authentication" })
        }

        const hash = md5(password + userObj.salt)
        if (hash !== userObj.hash) return res.status(401).send({ error: "incorrect password" })

        const sessionKey = md5(secret + Date.now() + username)
        sessionUser[sessionKey] = { username }

        res.cookie(cookieKey, sessionKey, {
            maxAge: 3600 * 1000,
            httpOnly: true,
            sameSite: 'None',
            secure: process.env.NODE_ENV === 'production'
        })

        res.send({ username, result: "success" })
    })

app.put('/logout', isLoggedIn, (req, res, next) => {
  try {
    const sid = req.cookies[cookieKey];
    if (sid && sessionUser[sid]) {
      delete sessionUser[sid];
    }


    res.clearCookie(cookieKey);

    if (req.logout) {

      req.logout((err) => {
        if (err) return next(err);
        return res.send("OK");
      });
    } else {
      return res.send("OK");
    }
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).send({ error: "Logout failed" });
  }
});


    app.put('/password', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const { password } = req.body
        if (!password) return res.status(400).send({ error: "Password required" })

        const newSalt = md5(username + Date.now())
        const newHash = md5(password + newSalt)

        await User.updateOne({ username }, { salt: newSalt, hash: newHash })
        res.send({ username, result: "password updated" })
    })
app.get("/auth/google",
    passport.authenticate("google", {
        scope: ["profile", "email"]
    })
);

app.get(
    "/e/callback",
    passport.authenticate("google", {
        failureRedirect: "/auth/google/failure",
        session: true
    }),
    async (req, res) => {


        const username = req.user.username;

        // create a sid cookie
        const sessionKey = md5(secret + Date.now() + username);
        sessionUser[sessionKey] = { username };

        res.cookie(cookieKey, sessionKey, {
            maxAge: 3600 * 1000,
            httpOnly: true,
            sameSite: "None",
            secure: true
        });

        // redirect to frontend
        res.redirect(process.env.FRONTEND_URL + "/main");
    }
);
app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/auth/google/failure",
    session: true
  }),
  async (req, res) => {
    try {
        const username = req.user.username;

      const sessionKey = md5(secret + Date.now() + username);
      sessionUser[sessionKey] = { username };

      res.cookie(cookieKey, sessionKey, {
        maxAge: 3600 * 1000,
        httpOnly: true,
        sameSite: "None",
        secure: true
      });


      res.redirect(process.env.FRONTEND_URL + "/main");
    } catch (err) {
      console.error(err);
      res.redirect(process.env.FRONTEND_URL + "/login?error=google");
    }
  }
);

app.get("/auth/google/failure", (req, res) => {
    res.status(401).send({ error: "Google authentication failed" });
});


    //linked
    app.get('/link/google', (req, res, next) => {

        const sid = req.cookies[cookieKey]
        if (!sid || !sessionUser[sid]) {
            return res.status(401).send({ error: "Must be logged in to link accounts" })
        }


        passport.authenticate('google', { scope: ['profile', 'email'], state: sid })(req, res, next)
    })


    //unlink
    app.post('/unlink/:provider', isLoggedIn, async (req, res) => {
        const provider = req.params.provider // e.g., 'google'
        const username = req.user.username

        const user = await User.findOne({ username })
        if (!user) return res.status(404).send({ error: "user not found" })

        if (!user.auth || !user.auth[provider]) {
            return res.status(400).send({ error: "provider not linked" })
        }

        const providerInfo = user.auth[provider]
        delete user.auth[provider]
        await user.save()

        try {
            let oauthUser = null
            const providerId = providerInfo.id
            if (providerId) {
                oauthUser = await User.findOne({ [`auth.${provider}.id`]: providerId })
            }
            if (oauthUser) {
                // do not delete the main user
                if (oauthUser.username !== username) {
                    await User.deleteOne({ username: oauthUser.username })
                    await Profile.deleteOne({ username: oauthUser.username })
                }
            }
        } catch (err) {
            console.error('Error removing oauth-only doc after unlink', err)
        }

        res.send({ username, result: `unlinked ${provider}` })
    })

    // expose isLoggedIn and sessionUser/cookieKey for other modules
    app.isLoggedIn = isLoggedIn
}

module.exports = {
    authModule,
    sessionUser,
    isLoggedIn,
    cookieKey
}
