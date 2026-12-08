import mongoose from "mongoose";
require("../mongodb_helper");

const Comment = require("../../models/comment");

describe("Comment model", () => {
  const postId = new mongoose.Types.ObjectId();
  const commenterId = new mongoose.Types.ObjectId();
  beforeEach(async () => {
    await Comment.deleteMany({});
  });

  it("has a message", () => {
    const comment = new Comment({ 
      message: "some comment", 
      post: postId, 
      commenter: commenterId });
    expect(comment.message).toEqual("some comment");
  });

  it("can list all comments", async () => {
    const comments = await Comment.find();
    expect(comments).toEqual([]);
  });

  it("can save a comment", async () => {
    const comment = new Comment({ 
      message: "some comment", 
      post: postId, 
      commenter: commenterId });

    await comment.save();
    const comments = await Comment.find();
    expect(comments[0].message).toEqual("some comment");
  });
});