const request = require("supertest");
const app = require("../../app");
const Post = require("../../models/post");
const { generateToken } = require("../../lib/token");

require("../mongodb_helper");

const authorId = "507f1f77bcf86cd799439011";
const otherUserId = "507f1f77bcf86cd799439012";
let post;

beforeEach(async () => {
	// Give each test a fresh post owned by the same author
	post = await Post.create({
		message: "A post for testing deletion",
		user: authorId,
	});
});

afterEach(async () => {
	// Clean up this test's post if it is still in the database
	if (post) {
		await Post.deleteOne({ _id: post.id });
	}
});

test("the author can delete their post", async () => {
	const token = generateToken(authorId);

	const response = await request(app)
		.delete(`/posts/${post.id}`)
		.set("Authorization", `Bearer ${token}`);

	expect(response.status).toBe(200);

	const savedPost = await Post.findById(post.id);
	expect(savedPost).toBeNull();
});

test("another user cannot delete the post", async () => {
	// Use a valid token for someone who does not own the post
	const token = generateToken(otherUserId);

	const response = await request(app)
		.delete(`/posts/${post.id}`)
		.set("Authorization", `Bearer ${token}`);

	expect(response.status).toBe(404);

	const savedPost = await Post.findById(post.id);
	expect(savedPost).not.toBeNull();
});
