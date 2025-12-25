const { sessionUser, isLoggedIn, authModule, cookieKey } = require('./auth')
const Profile = require('./models/profile')
const { upload, uploadToCloudinary } = require("./upload");
const stubUser = {
    username: "Sybil",
    headline: "Hello World",
    email: "foo@bar.com",
    dob: "11012002",
    phone: "111-222-3333",
    zipcode: "12345",
    following: []
}
module.exports = app => {
    const getTargetUser = (req) => req.params.user || req.user.username

    //headline stubs
    app.get('/headline/:user?', isLoggedIn, async (req, res) => {
        const username = getTargetUser(req)
        const p = await Profile.findOne({ username })
        res.send({ username, headline: p?.headline || "" })
    })

    app.put('/headline', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const { headline } = req.body

        await Profile.updateOne({ username }, { headline })
        res.send({ username, headline })
    })

    //email stubs
    app.get('/email/:user?', isLoggedIn, async (req, res) => {
        const username = getTargetUser(req)
        const p = await Profile.findOne({ username })
        res.send({ username, email: p?.email || "" })
    })

    app.put('/email', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const { email } = req.body
        await Profile.updateOne({ username }, { email })
        res.send({ username, email })
    })

    //display stubs
    app.get('/display/:user?', isLoggedIn, async (req, res) => {
        const username = getTargetUser(req)
        const p = await Profile.findOne({ username })
        res.send({ username, display: p?.display || "" })
    })

    app.put('/display', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const { display } = req.body
        await Profile.updateOne({ username }, { display })
        res.send({ username, display })
    })

    //zip stubs
    app.get('/zipcode/:user?', isLoggedIn, async (req, res) => {
        const username = getTargetUser(req)
        const p = await Profile.findOne({ username })
        res.send({ username, zipcode: p?.zipcode || "" })
    })

    app.put('/zipcode', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const { zipcode } = req.body
        await Profile.updateOne({ username }, { zipcode })
        res.send({ username, zipcode })
    })

    //dob stubs
    app.get('/dob/:user?', isLoggedIn, async (req, res) => {
        const username = getTargetUser(req)
        const p = await Profile.findOne({ username })
        res.send({ username, dob: p?.dob || "" })
    })

    // Phone Stubs
    app.get('/phone/:user?', isLoggedIn, async (req, res) => {
        const username = getTargetUser(req)
        const p = await Profile.findOne({ username })
        res.send({ username, phone: p?.phone || "" })
    })

    app.put('/phone', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const { phone } = req.body
        await Profile.updateOne({ username }, { phone })
        res.send({ username, phone })
    })
app.get("/avatar/:username", async (req, res) => {
  const { username } = req.params;

  try {
    const user = await Profile.findOne({ username });

    if (!user || !user.avatar) {
      return res.json({ avatar: null });
    }

    res.json({ avatar: user.avatar });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch avatar" });
  }
});


   app.put("/avatar", isLoggedIn, upload.single("image"), async (req, res) => {
    const username = req.user.username;

    if (!req.file) {
        return res.status(400).send({ error: "No file uploaded" });
    }

    const cloudUrl = await uploadToCloudinary(req.file.buffer);

    await Profile.updateOne(
        { username },
        { avatar: cloudUrl }
    );

    res.send({ username, avatar: cloudUrl });
});
}
