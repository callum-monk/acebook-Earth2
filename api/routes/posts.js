const express = require("express");
const router = express.Router();

const PostsController = require("../controllers/posts");

router.get("/", PostsController.getAllPosts);
router.post("/", PostsController.createPost);
// 5. This router is mounted under /posts, so POST /posts/:id/likes goes to likePost.
router.post("/:id/likes", PostsController.likePost);

module.exports = router;
