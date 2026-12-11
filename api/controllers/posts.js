const Post = require("../models/post");
const { generateToken } = require("../lib/token");
const notifyPostsUpdated = require("../utils/notifyPostsUpdated");
const { isObjectIdOrHexString } = require("mongoose");

async function getAllPosts(req, res) {
	const posts = await Post.find()
		.populate("user", "username avatar")
		.sort({ createdAt: -1, _id: -1 });
	const token = generateToken(req.user_id);
	const userId = req.user_id;
	res.status(200).json({ posts: posts, token: token, userId: userId });
}

async function createPost(req, res) {
	const post = new Post({
		message: req.body.message,
		user: req.user_id,
		img: req.file ? {
			data: req.file.buffer,
			contentType: req.file.mimetype,
		} : undefined,
	});

	await post.save();

  	notifyPostsUpdated(req);

	const newToken = generateToken(req.user_id);
	res.status(201).json({ message: "Post created", token: newToken });
}

async function editPost(req, res) {
	const postId = req.params.id;
	const newMessage = req.body.message
	const newToken = generateToken(req.user_id);
	try{
		const post = await Post.findById(postId);

		if (!post) {
			return res.status(404).json({message: "Unable to find post"});
		}

		if (post.user.toString() !== req.user_id) {
			return res.status(403).json({message: "Not authorised to edit this post"});
		}

		if (!newMessage || !newMessage.trim()) {
			return res.status(400).json({message: "Message is required"});
		}

		post.message = newMessage;
		await post.save();

		res.status(200).json({ message: "Post edited", post: post, token: newToken });

	} catch(err) {
		console.error(err);
		res.status(500).json({ message: "Unable to edit post" });
		}
}

async function updatePostLikes(req, res, update, message) {
	const postId = req.params.id;
	const userId = req.user_id;

	if (!isObjectIdOrHexString(postId)) {
		return res.status(400).json({ message: "Invalid post ID" });
	}

	const post = await Post.findByIdAndUpdate(postId, update);

	if (!post) {
		return res.status(404).json({ message: "Post not found" });
	}

	notifyPostsUpdated(req);

	const token = generateToken(userId);

	return res.status(200).json({ message, token });
}

async function likePost(req, res) {
	return updatePostLikes(
		req,
		res,
		{ $addToSet: { likes: req.user_id } },
		"Like recorded"
	);
}

async function unlikePost(req, res) {
	return updatePostLikes(
		req,
		res,
		{ $pull: { likes: req.user_id } },
		"Post unliked"
	);
}

async function deletePost(req, res) {
	const postId = req.params.id;
	const userId = req.user_id;

	if (!isObjectIdOrHexString(postId)) {
		return res.status(400).json({ message: "Invalid post ID" });
	}

	const deletedPost = await Post.findOneAndDelete({
		_id: postId,
		user: userId,
	});

	if (deletedPost === null) {
		return res.status(404).json({ message: "Post not found" });
	}

	const newToken = generateToken(userId);

	return res.status(200).json({ message: "Post deleted", token: newToken });
}

async function getPostImage(req, res)  {
	const postId = req.params.id;

	if (!isObjectIdOrHexString(postId)) {
		return res.status(400).json({ message: "Invalid post ID "});
	}

	const post = await Post.findById(postId);

	if (!post || !post.img || !post.img.data) {
		return res.status(404).json({ message: "Image not found"});
	}

	res.set("Content-Type", post.img.contentType);
	res.send(post.img.data);
}

async function deleteImage(req, res) {
	const postId = req.params.id;
	const userId = req.user_id;

	if (!isObjectIdOrHexString(postId)) {
		return res.status(400).json({ message: "Invalid post ID "});
	}

	await Post.updateOne({_id: postId}, {$unset: {img: 1}})

	const newToken = generateToken(userId);

	return res.status(200).json({ message: "Post deleted", token: newToken });
}

const PostsController = {
	getAllPosts: getAllPosts,
	createPost: createPost,
	// 4. Added likePost here to be exported from the controller
	likePost: likePost,
	unlikePost: unlikePost,

	editPost: editPost,
	deletePost: deletePost,

	getPostImage: getPostImage,
	deleteImage: deleteImage,
};

module.exports = PostsController;
