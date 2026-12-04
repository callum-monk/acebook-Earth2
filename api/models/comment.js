const mongoose = require("mongoose");

const CommentSchema = new mongoose.SchemaType({
  message: {
    type: String,
    required: true,
    trim: true,
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post",
    required: true,
  },
  commenter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

const Comment = mongoose.model("Comment", CommentSchema);

// ⚠️ These lines will create a test comment every time the server starts. ⚠️
// Delete this once you are creating your own comments.
const dateTimeString = new Date().toLocaleString("en-GB");
new Comment({ message: `Test comment, created at ${dateTimeString}`, post: "6b0d713d036b428b0cd1cf16", commenter: "6b0e9f7e036b428b0cd1cf18" }).save();

module.exports = Comment;
