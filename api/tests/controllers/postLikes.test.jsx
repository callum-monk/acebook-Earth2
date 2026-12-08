const request = require("supertest");
const app = require("../../app");
const Post = require("../../models/post");
const { generateToken } = require("../../lib/token");

require("../mongodb_helper");

const userId = "507f1f77bcf86cd799439011";
let post;
let token;

beforeEach(async () => {
	// Give each test its own post and a token for the same test user
	// A post needs a message and the ID of the user who wrote it
	post = await Post.create({
		message: "A post for testing likes",
		user: userId,
	});
	token = generateToken(userId);
});

afterEach(async () => {
	// Clean up only the post this test created
	if (post) {
		await Post.deleteOne({ _id: post.id });
	}
});

test("adds a like to a post", async () => {
	const response = await request(app)
		.post(`/posts/${post.id}/likes`)
		.set("Authorization", `Bearer ${token}`);

	expect(response.status).toBe(200);

	// Read the post again to check what was saved in MongoDB
	const updatedPost = await Post.findById(post.id);
	expect(updatedPost.likes).toHaveLength(1);
	expect(String(updatedPost.likes[0])).toBe(userId);
});

test("removes a like from a post", async () => {
	// Start with a post this user has already liked
	post.likes.push(userId);
	await post.save();

	const response = await request(app)
		.delete(`/posts/${post.id}/likes`)
		.set("Authorization", `Bearer ${token}`);

	expect(response.status).toBe(200);

	const updatedPost = await Post.findById(post.id);
	expect(updatedPost.likes).toHaveLength(0);
});
test("returns 400 when liking with an invalid post ID", async () => {
	// This text is in the wrong format for a MongoDB ID
	const response = await request(app)
		.post("/posts/not-an-id/likes")
		.set("Authorization", `Bearer ${token}`);

	expect(response.status).toBe(400);
});

test("returns 404 when unliking a post that does not exist", async () => {
	// A new Post gets an ID but it only exists in MongoDB after saving
	const unsavedPost = new Post();

	const response = await request(app)
		.delete(`/posts/${unsavedPost.id}/likes`)
		.set("Authorization", `Bearer ${token}`);

	expect(response.status).toBe(404);
});