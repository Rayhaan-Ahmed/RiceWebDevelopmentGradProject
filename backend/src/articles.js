const Article = require('./models/articles')
const { sessionUser, isLoggedIn, authModule, cookieKey } = require('./auth')
const { upload, uploadToCloudinary } = require("./upload");
module.exports = app => {

    // Add a comment
    app.put("/articles/:pid/comment", isLoggedIn, async (req, res) => {
        const pid = req.params.pid;
        const { text } = req.body;
        const username = req.user.username;

        if (!text || !text.trim()) {
            return res.status(400).send({ error: "Comment text required" });
        }

        const article = await Article.findOne({ pid });
        if (!article) return res.status(404).send({ error: "Article not found" });

        const newComment = {
            commentId: Date.now(),
            author: username,
            text,
            date: new Date()
        };

        article.comments.push(newComment);
        await article.save();

        res.send({ article });
    });

    // Edit a comment
    app.put("/articles/:pid/comments/:cid", isLoggedIn, async (req, res) => {
        const pid = req.params.pid;
        const cid = parseInt(req.params.cid);
        const { text } = req.body;

        const article = await Article.findOne({ pid });
        if (!article) return res.status(404).send({ error: "Article not found" });

        const comment = article.comments.find((c) => c.commentId === cid);
        if (!comment) return res.status(404).send({ error: "Comment not found" });

        if (comment.author !== req.user.username) {
            return res.status(403).send({ error: "Not your comment" });
        }

        comment.text = text;
        await article.save();

        res.send({ article });
    });

    // Delete a comment
    app.delete("/articles/:pid/comments/:cid", isLoggedIn, async (req, res) => {
        const pid = req.params.pid;
        const cid = parseInt(req.params.cid);

        const article = await Article.findOne({ pid });
        if (!article) return res.status(404).send({ error: "Article not found" });

        const comment = article.comments.find((c) => c.commentId === cid);
        if (!comment) return res.status(404).send({ error: "Comment not found" });

        if (comment.author !== req.user.username) {
            return res.status(403).send({ error: "Not your comment" });
        }

        article.comments = article.comments.filter((c) => c.commentId !== cid);
        await article.save();

        res.send({ article });
    });

    
app.get('/articles/:id?', isLoggedIn, async (req, res) => {
    const id = req.params.id;

    if (id) {
        const article = await Article.findOne({ pid: parseInt(id) });
        return res.send({ articles: article ? [article] : [] });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;


    const user = req.user;
    const authors = [user.username, ...(user.following || [])];


    const totalArticles = await Article.countDocuments({
        author: { $in: authors }
    });


    const articles = await Article.find({
        author: { $in: authors }
    })
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit);

    res.json({
        articles,
        page,
        totalPages: Math.ceil(totalArticles / limit),
        totalArticles
    });
});

     app.post("/article", isLoggedIn, upload.single("image"), async (req, res) => {
    try {
      const { text } = req.body;
      let imageUrl = null;

      if (req.file) {
        imageUrl = await uploadToCloudinary(req.file.buffer);
      }

      const count = await Article.countDocuments({});
      const newArticle = new Article({
        pid: count + 1,
        author: req.user.username,
        text,
        image: imageUrl,
        date: new Date(),
        comments: []
      });

      await newArticle.save();

      res.send({ articles: [newArticle] });
    } catch (err) {
      console.error(err);
      res.status(500).send({ error: "Failed to post article" });
    }
  });


    app.put('/articles/:id', isLoggedIn, async (req, res) => {
        const pid = parseInt(req.params.id)
        const { text } = req.body

        const article = await Article.findOne({ pid })
        if (!article) return res.status(404).send({ error: "Article not found" })

        article.text = text
        await article.save()

        res.send({ articles: [article] })
    })

}
