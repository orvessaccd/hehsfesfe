const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const PORT = process.env.PORT || 3001;
const MAX_HISTORY = 100;

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
  transports: ['websocket', 'polling'],
});

const COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b',
  '#10b981', '#06b6d4', '#f43f5e', '#6366f1',
];

const users = new Map();
const messageHistory = [];

function pickColor() {
  const used = new Set([...users.values()].map((u) => u.color));
  const available = COLORS.filter((c) => !used.has(c));
  return available.length ? available[Math.floor(Math.random() * available.length)] : COLORS[Math.floor(Math.random() * COLORS.length)];
}

function broadcastUsers() {
  const list = [...users.entries()].map(([id, u]) => ({
    id,
    username: u.username,
    color: u.color,
  }));
  io.emit('users', list);
}

io.on('connection', (socket) => {
  console.log(`[connect] ${socket.id}`);

  socket.on('join', ({ username }) => {
    if (!username?.trim()) return;

    users.set(socket.id, {
      username: username.trim(),
      color: pickColor(),
    });

    socket.emit('history', messageHistory);
    broadcastUsers();

    const joinMsg = {
      id: `sys-${Date.now()}`,
      username: '系统',
      text: `${username.trim()} 加入了聊天室`,
      timestamp: Date.now(),
      color: '#6b7280',
    };
    messageHistory.push(joinMsg);
    if (messageHistory.length > MAX_HISTORY) messageHistory.shift();
    io.emit('message', joinMsg);

    console.log(`[join] ${username} (${socket.id})`);
  });

  socket.on('message', ({ text }) => {
    const user = users.get(socket.id);
    if (!user || !text?.trim()) return;

    const msg = {
      id: `${socket.id}-${Date.now()}`,
      username: user.username,
      text: text.trim(),
      timestamp: Date.now(),
      color: user.color,
    };

    messageHistory.push(msg);
    if (messageHistory.length > MAX_HISTORY) messageHistory.shift();
    io.emit('message', msg);
  });

  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      const leaveMsg = {
        id: `sys-${Date.now()}`,
        username: '系统',
        text: `${user.username} 离开了聊天室`,
        timestamp: Date.now(),
        color: '#6b7280',
      };
      messageHistory.push(leaveMsg);
      if (messageHistory.length > MAX_HISTORY) messageHistory.shift();
      io.emit('message', leaveMsg);
      users.delete(socket.id);
      broadcastUsers();
      console.log(`[leave] ${user.username} (${socket.id})`);
    }
  });
});

const distPath = path.join(__dirname, '../frontend/dist/frontend/browser');
app.use(express.static(distPath));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    online: users.size,
    messages: messageHistory.length,
    uptime: process.uptime(),
  });
});

app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api') && !req.path.startsWith('/socket.io')) {
    return res.sendFile(path.join(distPath, 'index.html'));
  }
  next();
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
