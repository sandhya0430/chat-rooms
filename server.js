const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  socket.on("join", (p, ack) => {
    socket.data.username = p.username;
    socket.data.room = p.room;
    socket.join(p.room);
    ack({ ok: true, room: p.room, history: [] });
  });
  socket.on("message", (text) => {
    const room = socket.data.room;
    if (!room) return;
    io.to(room).emit("message", { username: socket.data.username, text, ts: Date.now() });
  });
});

server.listen(3000, () => console.log("http://localhost:3000"));
