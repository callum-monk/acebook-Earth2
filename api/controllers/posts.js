const Post = require("../models/post");
const { generateToken } = require("../lib/token");
// 1. Use Mongoose's ID checker to catch a bad post ID before querying MongoDB.
const { isObjectIdOrHexString } = require("mongoose");
const notifyPostsUpdated = require("../utils/notifyPostsUpdated");

async function getAllPosts(req, res) {
	const posts = await Post.find()
		.populate("user", "username avatar")
		.sort({ createdAt: -1, _id: -1 });
	const token = generateToken(req.user_id);
	// For LIKE?UNLIKE - make sure the posts output the uderID as well
	// This will be so we can check if the post has been liked by the current user
	const userId = req.user_id;
	// Add the userID in the response as well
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

// Function for editing posts
async function editPost(req, res) {
	const postId = req.params.id;
	const newMessage = req.body.message
	const newToken = generateToken(req.user_id);
	try{
		const post = await Post.findById(postId);

		// Returns error if post doesn't exist / postId doesn't match a post
		if (!post) {
			return res.status(404).json({message: "Unable to find post"});
		}

		// Returns error if userId doesn't match the original post's userId
		if (post.user.toString() !== req.user_id) {
			return res.status(403).json({message: "Not authorised to edit this post"});
		}

		// Returns error if newMessage is empty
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

// 3. Create the function for handling likes
async function likePost(req, res) {
	// get the post ID from the URL so we know which post to update.
	const postId = req.params.id;
	// specifies which user is liking it: will be the current one as they are the ones logged in (tokenChecker gets the user ID from the verified token)
	const userId = req.user_id;

	// The post ID comes from the URL, so check that it's in the right format.
	// This is in case someone types in the URL themselves when trying to add a like to a nonexisting post
	if (!isObjectIdOrHexString(postId)) {
		// Send the error and stop here so we don't try the database update.
		return res.status(400).json({ message: "Invalid post ID" });
	}

	// findByIdAndUpdate - from MondoDB, built in fn. Takes two arguments:
	// 1. What you want to update, 2. What to update it with
	// $addToSet - "add this userId to the likes array if it is not there yet" - from mongoDB.
	// this ensures that two clicks from the same account still count as one like.
	const addLike = await Post.findByIdAndUpdate(postId, {
		$addToSet: { likes: userId },
	});

	// Mongoose returns null if it couldn't find a post with that ID.
	if (addLike === null) {
		// Stop here because there was no post to like
		return res.status(404).json({ message: "Post not found" });
	}

	// notifyt all connected clients of the update
	notifyPostsUpdated(req);

	// refresh the token, the same way createPost does for the logged-in user
	const newToken = generateToken(userId);

	// repeat click is still a success because the user's like is already recorded but it will not be addded again
	return res.status(200).json({ message: "Like recorded", token: newToken });
}

async function unlikePost(req, res) {
	// Similar to the likePosts function, with 1 difference and massage changea
	const postId = req.params.id;
	const userId = req.user_id;

	if (!isObjectIdOrHexString(postId)) {
		return res.status(400).json({ message: "Invalid post ID" });
	}

	const unlike = await Post.findByIdAndUpdate(postId, {
		// ONLY DIFFERENCE - $pull: remove this userId from the post's likes array.
		$pull: { likes: userId },
	});

	if (unlike === null) {
		return res.status(404).json({ message: "Post not found" });
	}

	// notifyt all connected clients of the update	
	notifyPostsUpdated(req);

	const newToken = generateToken(userId);

	return res.status(200).json({ message: "Post unliked", token: newToken });
}

async function deletePost(req, res) {
	// We get the post id so we know which post to send the DELTE request to
	const postId = req.params.id;
	// Get the userId to make sure we can only delete our own posts
	const userId = req.user_id;

	// doing the check again to ensure the post is valid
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
