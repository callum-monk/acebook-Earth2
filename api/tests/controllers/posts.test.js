const request = require("supertest");
const JWT = require("jsonwebtoken");
import mongoose from "mongoose";

const app = require("../../app");
const Post = require("../../models/post");
const User = require("../../models/user");
import { vi, beforeEach } from "vitest";

require("../mongodb_helper");

const secret = process.env.JWT_SECRET;

vi.mock("../../utils/notifyPostsUpdated", () => ( vi.fn()));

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

describe("/posts", () => {
  let user;
  
  beforeEach(async () => {
    
    user = new User({
      username: "testUser",
      email: "post-test@test.com",
      password: "Password1234",
    });
    
    await user.save();
    token = createToken(user.id);
    await Post.deleteMany({});
  });

  afterEach(async () => {
    await User.deleteMany({});
    await Post.deleteMany({});
  });

  // let token;

  describe("POST, when a valid token is present", () => {
    test("responds with a 201", async () => {
      const response = await request(app)
        .post("/posts")
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "Hello World!" });
      expect(response.status).toEqual(201);
    });

    test("creates a new post", async () => {
      await request(app)
        .post("/posts")
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "Hello World!!" });

      const posts = await Post.find();
      expect(posts.length).toEqual(1);
      expect(posts[0].message).toEqual("Hello World!!");
    });
    test("creates a post with an image", async () => {
      await request(app)
        .post("/posts")
        .set("Authorization", `Bearer ${token}`)
        .field( "message", "Hello World!!" )
        .attach("image", Buffer.from("fake image content"), {
          filename: "test.png",
          contentType: "image/png",
        });

      const posts = await Post.find();
      expect(posts.length).toEqual(1);
      expect(posts[0].message).toEqual("Hello World!!");
      expect(posts[0].img.contentType).toEqual("image/png");
    });

    test("returns a new token", async () => {
      const testApp = request(app);
      const response = await testApp
        .post("/posts")
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "hello world" });

      const newToken = response.body.token;
      const newTokenDecoded = JWT.decode(newToken, process.env.JWT_SECRET);
      const oldTokenDecoded = JWT.decode(token, process.env.JWT_SECRET);

      // iat stands for issued at
      expect(newTokenDecoded.iat > oldTokenDecoded.iat).toEqual(true);
    });
  });

  describe("POST, when token is missing", () => {
    test("responds with a 401", async () => {
      const response = await request(app)
        .post("/posts")
        .send({ message: "hello again world" });

      expect(response.status).toEqual(401);
    });

    test("a post is not created", async () => {
      const response = await request(app)
        .post("/posts")
        .send({ message: "hello again world" });

      const posts = await Post.find();
      expect(posts.length).toEqual(0);
    });

    test("a token is not returned", async () => {
      const response = await request(app)
        .post("/posts")
        .send({ message: "hello again world" });

      expect(response.body.token).toEqual(undefined);
    });
  });

  describe("GET, when token is present", () => {
    test("the response code is 200", async () => {
      const post1 = new Post({ message: "I love all my children equally", user: user._id });
      const post2 = new Post({ message: "I've never cared for GOB", user: user._id });
      await post1.save();
      await post2.save();

      const response = await request(app)
        .get("/posts")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toEqual(200);
    });

    test("returns every post in the collection", async () => {
      const post1 = new Post({ message: "howdy!", user: user._id });
      const post2 = new Post({ message: "hola!", user: user._id });
      await post1.save();
      await post2.save();

      const response = await request(app)
        .get("/posts")
        .set("Authorization", `Bearer ${token}`);

      const posts = response.body.posts;
      const firstPost = posts[0];
      const secondPost = posts[1];

      expect(posts.length).toEqual(2);
      expect(posts.map(post=>post.message)).toEqual(expect.arrayContaining(["howdy!", "hola!"]));
    });

    test("returns a new token", async () => {
      const post1 = new Post({ message: "First Post!", user: user._id });
      const post2 = new Post({ message: "Second Post!", user: user._id });
      await post1.save();
      await post2.save();

      const response = await request(app)
        .get("/posts")
        .set("Authorization", `Bearer ${token}`);

      const newToken = response.body.token;
      const newTokenDecoded = JWT.decode(newToken, process.env.JWT_SECRET);
      const oldTokenDecoded = JWT.decode(token, process.env.JWT_SECRET);

      // iat stands for issued at
      expect(newTokenDecoded.iat > oldTokenDecoded.iat).toEqual(true);
    });

    test("returns post with newest at the top", async () => {
      const post1 = new Post({message: "This is the first post!", user: user._id, createdAt: new Date("2026-12-01T09:00:00Z")
      });
      
      const post2 = new Post({message: "This is the second post!", user: user._id, createdAt: new Date("2026-12-03T09:00:00Z")
      });

      await post1.save();
      await post2.save();
      

      const response = await request(app)
        .get("/posts")
        .set("Authorization", `Bearer ${token}`);

      const posts = response.body.posts;

      expect(posts[0].message).toEqual("This is the second post!");
      expect(posts[1].message).toEqual("This is the first post!");
    })

  });

  describe("GET, when token is missing", () => {
    test("the response code is 401", async () => {
      const post1 = new Post({ message: "howdy!",user: user._id });
      const post2 = new Post({ message: "hola!", user: user._id });
      await post1.save();
      await post2.save();

      const response = await request(app).get("/posts");

      expect(response.status).toEqual(401);
    });

    test("returns no posts", async () => {
      const post1 = new Post({ message: "howdy!", user: user._id });
      const post2 = new Post({ message: "hola!", user: user._id });
      await post1.save();
      await post2.save();

      const response = await request(app).get("/posts");

      expect(response.body.posts).toEqual(undefined);
    });

    test("does not return a new token", async () => {
      const post1 = new Post({ message: "howdy!", user: user._id });
      const post2 = new Post({ message: "hola!", user: user._id });
      await post1.save();
      await post2.save();

      const response = await request(app).get("/posts");

      expect(response.body.token).toEqual(undefined);
    });
  });

  // Post editing feature tests

  describe("POST edits, when a valid token is present", () => {
    test("edits a post and responds with a 200", async () => {
      const post = new Post({ message: "howdy!", user: user._id });
      await post.save();
      const response = await request(app)
        .post(`/posts/${post._id}/edit`)
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "Hello World!" });
      expect(response.status).toEqual(200);
    });
    test("edits a post and the text is the edited version", async () => {
      const post = new Post({ message: "howdy!", user: user._id });
      await post.save();

      const response = await request(app)
        .post(`/posts/${post._id}/edit`)
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "Hello World!" });

      const posts = await Post.find();
      expect(posts[0].message).toEqual("Hello World!");
    })
    test("returns error when no text is provided and original post is unchanged", async () => {
      const post = new Post({ message: "howdy!", user: user._id });
      await post.save();
      const response = await request(app)
        .post(`/posts/${post._id}/edit`)
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "" });
      expect(response.status).toEqual(400);
      const unchangedPost = await Post.findById(post._id);
      expect(unchangedPost.message).toEqual("howdy!");
    })
    test("returns error when only whitespace is provided and original post is unchanged", async () => {
      const post = new Post({ message: "howdy!", user: user._id });
      await post.save();
      const response = await request(app)
        .post(`/posts/${post._id}/edit`)
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "    " });
      expect(response.status).toEqual(400);
      const unchangedPost = await Post.findById(post._id);
      expect(unchangedPost.message).toEqual("howdy!");
    })
    test("returns error when no post exists", async () => {
      const postId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .post(`/posts/${postId}/edit`)
        .set("Authorization", `Bearer ${token}`)
        .send({ message: "" });
      expect(response.status).toEqual(404);
    })
    test("returns error when wrong user tries to edit post", async () => {
      const otherUser = new User ({
        username: "otherUser",
        email: "other@test.com",
        password: "Password1234",
      });
      await otherUser.save()
      const post = new Post({ message: "howdy!", user: user._id });
      await post.save();
      const otherUserToken = createToken(otherUser.id);
      const response = await request(app)
        .post(`/posts/${post._id}/edit`)
        .set("Authorization", `Bearer ${otherUserToken}`)
        .send({ message: "I've hacked your post!" });
      expect(response.status).toEqual(403);
      const unchangedPost = await Post.findById(post._id);
      expect(unchangedPost.message).toEqual("howdy!");
    })
  });
  test("retrieves an image from a post", async () => {
    const post = new Post({
      message: "Hello World!",
      user: user._id,
      img: {
        data: Buffer.from("fake image content"),
        contentType: "image/png",
      },
    });
    await post.save();

    const response = await request(app)
      .get(`/posts/${post._id}/image`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toEqual(200);
    expect(response.headers["content-type"]).toContain("image/png");
  });
  test("returns an error when a post has no image", async () => {
  const post = new Post({ message: "Hello World!", user: user._id });
  await post.save();

  const response = await request(app)
    .get(`/posts/${post._id}/image`)
    .set("Authorization", `Bearer ${token}`);

  expect(response.status).toEqual(404);
});
test("deletes an image from a post", async () => {
  const post = new Post({
    message: "Hello World!",
    user: user._id,
    img: {
      data: Buffer.from("fake image content"),
      contentType: "image/png",
    },
  });
  await post.save();

  const response = await request(app)
    .delete(`/posts/${post._id}/image`)
    .set("Authorization", `Bearer ${token}`);

  expect(response.status).toEqual(200);

  const updatedPost = await Post.findById(post._id);
  expect(updatedPost).not.toBeNull();
  expect(updatedPost.img.data).toBeUndefined();
  expect(updatedPost.img.contentType).toBeUndefined();
});
});

