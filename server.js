const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

function leaveCurrentRoom(socket) {
  const { room, username } = socket.data;
  if (!room) return;
  socket.leave(room);
  socket.to(room).emit("notice", { text: `${username} left`, ts: Date.now() });
  socket.data.room = null;
}

io.on("connection", (socket) => {
  socket.on("join", (p, ack) => {
    leaveCurrentRoom(socket);
    socket.data.username = p.username;
    socket.data.room = p.room;
    socket.join(p.room);
    socket.to(p.room).emit("notice", { text: `${p.username} joined`, ts: Date.now() });
    ack({ ok: true, room: p.room, history: [] });
  });
  socket.on("message", (text) => {
    const room = socket.data.room;
    if (!room) return;
    io.to(room).emit("message", { username: socket.data.username, text, ts: Date.now() });
  });
  socket.on("disconnecting", () => leaveCurrentRoom(socket));
});

server.listen(3000, () => console.log("http://localhost:3000"));