const express = require("express");
const router = express.Router();

const PostsController = require("../controllers/posts");
const CommentsController = require("../controllers/comments")

router.get("/", PostsController.getAllPosts);
router.post("/", PostsController.createPost);
//This router is mounted under /posts, so POST /posts/:id/likes goes to likePost.
router.post("/:id/likes", PostsController.likePost);
// Route for unliking post via the delete request - found in services/posts.js in the FE
router.delete("/:id/likes", PostsController.unlikePost);

// Route for editing a post
router.post("/:id/edit", PostsController.editPost);

// Route for commenting on a post
router.delete("/:id", PostsController.deletePost);
router.get("/:postId/comments", CommentsController.getComments);
router.post("/:postId/comments", CommentsController.createComment);

module.exports = router;
