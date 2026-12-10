const express = require("express");
const router = express.Router();

// Multer is Express middleware that processes multipart/form-data for image uploading/storing
const multer = require("multer");
const upload = multer({
    storage: multer.memoryStorage(),
});

const PostsController = require("../controllers/posts");
const CommentsController = require("../controllers/comments")

// Getting posts
router.get("/", PostsController.getAllPosts);

// Creating a post
router.post("/", upload.single("image"), PostsController.createPost);

//This router is mounted under /posts, so POST /posts/:id/likes goes to likePost.
router.post("/:id/likes", PostsController.likePost);

// Route for unliking post via the delete request - found in services/posts.js in the FE
router.delete("/:id/likes", PostsController.unlikePost);

// Editing a post
router.post("/:id/edit", PostsController.editPost);

// Deleting a post
router.delete("/:id", PostsController.deletePost);

// Images
router.get("/:id/image", PostsController.getPostImage);
router.delete("/:id/image", PostsController.deleteImage);

// Commenting on a post
router.get("/:postId/comments", CommentsController.getComments);
router.post("/:postId/comments", CommentsController.createComment);

module.exports = router;
