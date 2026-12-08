require("../mongodb_helper");

const Post = require("../../models/post");
const User = require("../../models/user");

describe("Post model", () => {
  let user;

  beforeEach(async () => {
    await Post.deleteMany({});
    await User.deleteMany({});

    user = new User({
      username: "testUser",
      email: "test@example.com",
      password: "testpassword"
    });

    await user.save;
  });

  it("has a message", () => {
    const post = new Post({ message: "some message" });

    expect(post.message).toEqual("some message");
  });

  it("can list all posts", async () => {
    const posts = await Post.find();
    expect(posts).toEqual([]);
  });

  it("can save a post", async () => {
    const post = new Post({ 
      message: "some message",
      user: user._id 
    });

    await post.save();
    const posts = await Post.find();
    expect(posts[0].message).toEqual("some message");
  });
});
