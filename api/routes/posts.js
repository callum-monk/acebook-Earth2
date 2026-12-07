const express = require("express");
const router = express.Router();

const PostsController = require("../controllers/posts");
const CommentsController = require("../controllers/comments")

router.get("/", PostsController.getAllPosts);
router.post("/", PostsController.createPost);

router.get("/:postId/comments", CommentsController.getComments);
router.post("/:postId/comments", CommentsController.createComment);

module.exports = router;
