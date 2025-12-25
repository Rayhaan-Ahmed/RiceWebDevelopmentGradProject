const Profile = require('./models/profile')
const { sessionUser, isLoggedIn, authModule, cookieKey } = require('./auth')
module.exports = app => {

    const getTargetUser = (req) => req.params.user || req.user.username

    app.get('/following/:user?', isLoggedIn, async (req, res) => {
        const username = getTargetUser(req)
        const profile = await Profile.findOne({ username })
        if (!profile) return res.status(404).send({ error: "Profile not found" })
        res.send({ username, following: profile.following || [] })
    })

    app.put('/following/:user', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const userToFollow = req.params.user

        if (!userToFollow) return res.status(400).send({ error: "User to follow required" })
        if (userToFollow === username) return res.status(400).send({ error: "Cannot follow yourself" })

        const profile = await Profile.findOne({ username })
        if (!profile) return res.status(404).send({ error: "Profile not found" })

        const followprofile = await Profile.findOne({ username: userToFollow })
        if (!followprofile) return res.status(404).send({ error: "follow Profile not found" })

        if (!profile.following.includes(userToFollow)) {
            profile.following.push(userToFollow)
            await profile.save()
        }

        res.send({ username, following: profile.following })
    })
    app.delete('/following/:user', isLoggedIn, async (req, res) => {
        const username = req.user.username
        const userToUnfollow = req.params.user

        const profile = await Profile.findOne({ username })
        if (!profile) return res.status(404).send({ error: "Profile not found" })

        profile.following = profile.following.filter(u => u !== userToUnfollow)
        await profile.save()

        res.send({ username, following: profile.following })
    })
}
