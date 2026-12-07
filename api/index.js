const app = require("./app.js");
const { connectToDatabase } = require("./db/db.js");

// adding HTTP server that express and socket.io can use
const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL
  }
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log("User connected: ", socket.id);

  socket.on("disconnect: ", () => {
    console.log("User disconnected: ", socket.id);
  })
})

function listenForRequests() {
  const port = process.env.PORT || 3000;
  server.listen(port, () => {
    console.log("Now listening on port", port);
  });
}

connectToDatabase().then(() => {
  listenForRequests();
});
