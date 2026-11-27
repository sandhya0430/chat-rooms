# Chat Rooms

Real-time chat with rooms. Join a room by name and messages go live to everyone in that room.

**Stack:** Node.js, Express, Socket.IO, plain HTML/CSS/JS (no build step).

## Run
```bash
npm install
npm start
# open http://localhost:3000 in two or three tabs
```
Use different names, join the same room in two tabs and a different room in a third to see isolation.

## Features
- Join a room by name (name and room are trimmed and validated)
- Live messages to that room only
- Join/leave notices, switch rooms from the chat screen
- Server-generated timestamps, shown in each viewer's local time
- Last 50 messages per room shown to late joiners
- Basic styling, Enter to send

## Known limitations
- Everything is in memory: restart loses history and rooms
- Single server only (scaling needs the Socket.IO Redis adapter)
- No authentication; names are only unique within a room while connected
