const User = require("../models/user");
const Post = require("../models/post");
const { generateToken } = require("../lib/token");

async function getProfile(req, res) {
  const userId = req.params.userId;

  const user = await User.findById(userId).select("_id username");

  const posts = await Post.find({ user: userId })
    .populate("user", "username")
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
