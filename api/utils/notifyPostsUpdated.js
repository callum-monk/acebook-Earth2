// a reusable function to call the PostsUpdated event

function notifyPostsUpdated(req) {
    const io = req.app.get("io");
    if (!io) return;
    io.emit("postsUpdated");
    console.log("postsUpdated event emitted");
};

module.exports = notifyPostsUpdated;