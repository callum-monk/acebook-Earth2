const mongoose = require("mongoose");

const CommentSchema = new mongoose.SchemaType({

})


const Comment = mongoose.model("Comment", CommentSchema);

module.exports = Comment;