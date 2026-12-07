import mongoose from "mongoose";
const request = require("supertest");
const JWT = require("jsonwebtoken");

const app = require("../../app");
const Comment = require("../../models/comment");
const Post = require("../../models/post");
const User = require("../../models/user");

require("../mongodb_helper");

const secret = process.env.JWT_SECRET;

function createToken(userId) {
  return JWT.sign(
    {
      sub: userId,
      // Backdate this token of 5 minutes
      iat: Math.floor(Date.now() / 1000) - 5 * 60,
      // Set the JWT token to expire in 10 minutes
      exp: Math.floor(Date.now() / 1000) + 10 * 60,
    },
    secret
  );
}

let token;
describe("/comments", () => {
  beforeAll(async () => {
    const user = new User({
        username: "blueRabbit",
        email: "post-test@test.com",
        password: "Password1234",
    });
    await user.save();
    await Post.deleteMany({});
    await Comment.deleteMany({});
    token = createToken(user.id);
  });

  afterEach(async () => {
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});
  });

describe("POST, when a valid token is present", () => {
    const postId = new mongoose.Types.ObjectId();
    const commenterId = new mongoose.Types.ObjectId();
    test("responds with a 201", async () => {
        const response = await request(app)
            .post(`/posts/${postId}/comments`)
            .set("Authorization", `Bearer ${token}`)
            .send({ message: "Hello World!" });
    expect(response.status).toEqual(201);
    });

    test("creates a new comment", async () => {
        await request(app)
            .post(`/posts/${postId}/comments`)
            .set("Authorization", `Bearer ${token}`)
            .send({ message: "Hello World!!" });
        const comments = await Comment.find();
        expect(comments.length).toEqual(1);
        expect(comments[0].message).toEqual("Hello World!!");
    });
    
    test("returns a new token", async () => {
        const testApp = request(app);
        const response = await testApp
            .post(`/posts/${postId}/comments`)
            .set("Authorization", `Bearer ${token}`)
            .send({ message: "hello world" });

      const newToken = response.body.token;
      const newTokenDecoded = JWT.decode(newToken, process.env.JWT_SECRET);
      const oldTokenDecoded = JWT.decode(token, process.env.JWT_SECRET);

      // iat stands for issued at
      expect(newTokenDecoded.iat > oldTokenDecoded.iat).toEqual(true);
    });
});
});

describe("POST, when token is missing", () => {
    const postId = new mongoose.Types.ObjectId();
    const commenterId = new mongoose.Types.ObjectId();
    test("responds with a 401", async () => {
      const response = await request(app)
        .post(`/posts/${postId}/comments`)
        .send({ message: "hello again world" });

      expect(response.status).toEqual(401);
    });

    test("a comment is not created", async () => {
      const response = await request(app)
        .post(`/posts/${postId}/comments`)
        .send({ message: "hello again world" });

      const comments = await Comment.find();
      expect(comments.length).toEqual(0);
    });

    test("a token is not returned", async () => {
      const response = await request(app)
        .post(`/posts/${postId}/comments`)
        .send({ message: "hello again world" });

      expect(response.body.token).toEqual(undefined);
    });
  });

describe("GET, when token is present", () => {
    test("the response code is 200", async () => {
        const postId = new mongoose.Types.ObjectId();
        const commenterId = new mongoose.Types.ObjectId();
        const comment1 = new Comment({ message: "I love all my children equally", post: postId, commenter: commenterId });
        const comment2 = new Comment({ message: "I've never cared for GOB", post: postId, commenter: commenterId });
        await comment1.save();
        await comment2.save();

      const response = await request(app)
        .get(`/posts/${postId}/comments`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toEqual(200);
    });

    test("returns every comment associated with the post", async () => {
        const postId = new mongoose.Types.ObjectId();
        const commenterId = new mongoose.Types.ObjectId();
        const comment1 = new Comment({ message: "howdy!", post: postId, commenter: commenterId });
        const comment2 = new Comment({ message: "hola!", post: postId, commenter: commenterId });
        await comment1.save();
        await comment2.save();

        const response = await request(app)
            .get(`/posts/${postId}/comments`)
            .set("Authorization", `Bearer ${token}`);

        const comments = response.body.comment;

        expect(comments.length).toEqual(2);
        expect(comments.map(comment=>comment.message)).toEqual(expect.arrayContaining(["howdy!", "hola!"]));
    });

    test("returns a new token", async () => {
        const postId = new mongoose.Types.ObjectId();
        const commenterId = new mongoose.Types.ObjectId();
        const comment1 = new Comment({ message: "first post!", post: postId, commenter: commenterId });
        const comment2 = new Comment({ message: "second post!", post: postId, commenter: commenterId });
        await comment1.save();
        await comment2.save();


      const response = await request(app)
        .get(`/posts/${postId}/comments`)
        .set("Authorization", `Bearer ${token}`);

      const newToken = response.body.token;
      const newTokenDecoded = JWT.decode(newToken, process.env.JWT_SECRET);
      const oldTokenDecoded = JWT.decode(token, process.env.JWT_SECRET);


      // iat stands for issued at
      expect(newTokenDecoded.iat > oldTokenDecoded.iat).toEqual(true);
    });

  });


