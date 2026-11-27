const socket = io();
const $ = (id) => document.getElementById(id);
let me = "";

function time(ts) {
  // server sends a UTC timestamp; format in the viewer's local time
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(m) {
  const div = document.createElement("div");
  div.className = "msg" + (m.username === me ? " mine" : "");
  const meta = document.createElement("div");
  meta.className = "meta";
  meta.textContent = `${m.username} · ${time(m.ts)}`; // textContent, not innerHTML (avoids XSS)
  const body = document.createElement("div");
  body.textContent = m.text;
  div.append(meta, body);
  $("messages").append(div);
  $("messages").scrollTop = $("messages").scrollHeight;
}

function addNotice(n) {
  const div = document.createElement("div");
  div.className = "notice";
  div.textContent = `${n.text} · ${time(n.ts)}`;
  $("messages").append(div);
  $("messages").scrollTop = $("messages").scrollHeight;
}

function join() {
  const username = $("username").value.trim();
  const room = $("room").value.trim();
  $("error").textContent = "";
  socket.emit("join", { username, room }, (res) => {
    if (!res.ok) { $("error").textContent = res.error; return; }
    me = username;
    $("join").classList.add("hidden");
    $("chat").classList.remove("hidden");
    $("roomTitle").textContent = `# ${res.room}`;
    $("messages").innerHTML = ""; // clearing only, no user content involved
    res.history.forEach(addMessage);
    $("input").focus();
  });
}

$("joinBtn").onclick = join;
$("room").addEventListener("keydown", (e) => { if (e.key === "Enter") join(); });
$("switchBtn").onclick = () => {
  $("chat").classList.add("hidden");
  $("join").classList.remove("hidden");
};

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("input").value.trim();
  if (!text) return;
  socket.emit("message", text);
  $("input").value = "";
});

socket.on("message", addMessage);
socket.on("notice", addNotice);
