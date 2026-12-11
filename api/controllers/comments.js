const Comment = require("../models/comment");
const { generateToken } = require("../lib/token");
const notifyPostsUpdated = require("../utils/notifyPostsUpdated");

async function getComments(req, res) {
  const comments = await Comment.find({ post: req.params.postId }).populate("commenter", "username avatar");
  const token = generateToken(req.user_id);
  res.status(200).json({ comment: comments, token: token });
}

async function createComment(req, res) {
  const comment = new Comment({
    message: req.body.message,
    post: req.params.postId,
    commenter: req.user_id,
  });

  await comment.save();

  await comment.populate("commenter", "username avatar")

  	notifyPostsUpdated(req);

  const token = generateToken(req.user_id);
  res.status(201).json({ comment, token });
}

const CommentsController = {
  getComments: getComments,
  createComment: createComment,
};

module.exports = CommentsController;
