import express from "express";
const router = express.Router();

import PostsController from "../controllers/posts.js";

router.get("/", PostsController.getAllPosts);
router.post("/", PostsController.createPost);

export default router;
