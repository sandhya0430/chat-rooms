const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const MAX_NAME = 30;
const MAX_MSG = 500;
const HISTORY_LIMIT = 50;

// In-memory only: lost on restart (known limitation, see README)
const history = {}; // room -> [messages]

function clean(s, max) {
  return String(s || "").trim().slice(0, max);
}

function usernameTaken(room, username, selfId) {
  const sockets = io.sockets.adapter.rooms.get(room) || new Set();
  for (const id of sockets) {
    if (id === selfId) continue;
    const s = io.sockets.sockets.get(id);
    if (s && s.data.username.toLowerCase() === username.toLowerCase()) return true;
  }
  return false;
}

function leaveCurrentRoom(socket) {
  const { room, username } = socket.data;
  if (!room) return;
  socket.leave(room);
  socket.to(room).emit("notice", { text: `${username} left`, ts: Date.now() });
  socket.data.room = null;
}

io.on("connection", (socket) => {
  socket.on("join", (payload, ack) => {
    const username = clean(payload && payload.username, MAX_NAME);
    const room = clean(payload && payload.room, MAX_NAME);
    if (!username || !room) return ack && ack({ ok: false, error: "Name and room are required" });
    if (usernameTaken(room, username, socket.id))
      return ack && ack({ ok: false, error: "That name is taken in this room" });

    leaveCurrentRoom(socket);
    socket.data.username = username;
    socket.data.room = room;
    socket.join(room);
    socket.to(room).emit("notice", { text: `${username} joined`, ts: Date.now() });
    ack && ack({ ok: true, room, history: history[room] || [] });
  });

  socket.on("message", (text) => {
    const { room, username } = socket.data;
    const body = clean(text, MAX_MSG);
    if (!room || !body) return;
    const msg = { username, text: body, ts: Date.now() };
    (history[room] = history[room] || []).push(msg);
    if (history[room].length > HISTORY_LIMIT) history[room].shift();
    io.to(room).emit("message", msg);
  });

  socket.on("disconnecting", () => leaveCurrentRoom(socket));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Chat running at http://localhost:${PORT}`));