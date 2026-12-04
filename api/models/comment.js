const mongoose = require("mongoose");

const CommentScheme = new mongoose.SchemaType({

})


const Comment = mongoose.model("Comment", PostSchema);

module.exports = Comment;