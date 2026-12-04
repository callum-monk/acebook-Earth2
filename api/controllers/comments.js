const Comment = require("../models/post");
const { generateToken } = require("../lib/token");

async function getComments(req, res) {
  const comments = await Comment.find({ post: req.params.postId });
  const token = generateToken(req.user_id);
  res.status(200).json( comments, token )
}

async function createComment(req, res) {}

const CommentsController = {
  getComments: getComments,
  createComment: createComment,
};

module.exports = CommentsController;
