# Prompts

Replace this with the prompts you actually used, in order. Suggested starting set:

## 1. Scaffold
Build a real-time chat app using Node.js, Express and Socket.IO with plain HTML/CSS/JS frontend (no framework, no build step). Start with a minimal server serving a single page with a username input, room name input, and a Join button. Keep it in as few files as possible and give me run instructions.

## 2. Rooms
Add room support. When a user joins a room by name, put them in that Socket.IO room. Messages must only go to users in the same room. Show a "X joined / X left" notice. If a user joins another room, they must leave the previous one. Trim and validate names (no empty names).

## 3. Timestamps
Add a timestamp to each message. Generate it on the server, and format it on the client in the user's local time.

## 4. Styling
Add simple clean styling: message bubbles, my messages on the right and others on the left, auto-scroll to the newest message, and Enter to send.

## 5. Review
Review this code for bugs: XSS from rendering messages, users staying in old rooms, disconnect handling, and empty or duplicate usernames. List the issues, then fix them.
