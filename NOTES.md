# Talking notes (for the interview)

- How rooms work: `socket.join(room)` on the server; messages use `io.to(room).emit(...)`, so only sockets in that room receive them.
- Switching rooms: server calls `socket.leave(oldRoom)` before joining the new one.
- Disconnect: `disconnecting` event fires while the socket still knows its rooms; I send a "left" notice there.
- Timestamps: created on the server (one clock for everyone), formatted on the client in local time.
- XSS: messages rendered with `textContent`, never `innerHTML`.
- Validation: trim, max length, empty rejected, duplicate name in a room rejected.
- What breaks at 10,000 users: one Node process, in-memory history, no rate limiting. Fix: Redis adapter, a database, rate limits, auth.
- Least sure about: behavior across multiple servers and reconnection (a reconnecting client gets a new socket and is not auto re-joined).
