const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../../app");
const User = require("../../models/user");
const Post = require("../../models/post");
const { generateToken } = require("../../lib/token");

require("../mongodb_helper");

describe("GET /users/:userId", () => {
  let viewer;
  let profileUser;
  let token;

  beforeEach(async () => {
    await Post.deleteMany({});
    await User.deleteMany({});

    viewer = await User.create({
      username: "viewer",
      email: "viewer@example.com",
      password: "Password1234",
    });

    profileUser = await User.create({
      username: "author",
      email: "author@example.com",
      password: "Password1234",
    });

    token = generateToken(viewer.id);
  });

  afterEach(async () => {
    await Post.deleteMany({});
    await User.deleteMany({});
  });

  test("returns the selected user's public details and only their posts", async () => {
    await Post.create({ message: "Author's post", user: profileUser.id });
    await Post.create({ message: "Viewer's post", user: viewer.id });

    const response = await request(app)
      .get(`/users/${profileUser.id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.user).toEqual({
      _id: profileUser.id,
      username: "author",
    });

    expect(response.body.posts).toHaveLength(1);
    expect(response.body.posts[0].message).toBe("Author's post");
    expect(response.body.posts[0].user.username).toBe("author");
    expect(response.body.viewerUserId).toBe(viewer.id);
    expect(response.body.token).toEqual(expect.any(String));
  });

  test("returns an empty posts array for a user with no posts", async () => {
    const response = await request(app)
      .get(`/users/${profileUser.id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.posts).toEqual([]);
  });

  test("rejects a malformed user ID", async () => {
    const response = await request(app)
      .get("/users/not-an-id")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid user ID");
  });

  test("returns 404 for a valid ID with no user", async () => {
    const missingId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .get(`/users/${missingId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("User not found");
  });

  test("requires a login token", async () => {
    const response = await request(app).get(`/users/${profileUser.id}`);

    expect(response.status).toBe(401);
  });
});
