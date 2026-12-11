const User = require("../models/user");
const Post = require("../models/post");
const { isObjectIdOrHexString } = require("mongoose");
const { generateToken } = require("../lib/token");

async function getProfile(req, res) {
  const userId = req.params.userId;
  const postId = req.params.id

  // If userId is not a valid ObjectId
  if (!isObjectIdOrHexString(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = await User.findById(userId).select("_id username avatar");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const posts = await Post.find({ user: userId })
    .populate("user", "username avatar")
    .sort({ createdAt: -1, _id: -1 });

  const token = generateToken(req.user_id);
  return res.status(200).json({
    user,
    posts,
    token,
    viewerUserId: req.user_id,
  });
}

const ProfileController = {
  getProfile: getProfile,
};

module.exports = ProfileController;
