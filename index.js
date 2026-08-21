/**
 * Project 48: Capstone Sprint 2 (Backend)
 * Emganwini Nedbank Hub | Master Project Portfolio
 * Created by Tonde
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health route
app.get('/', (req, res) => {
  res.json({
    status: 'ONLINE',
    sprint: 'Capstone Sprint 2 (Backend)',
    hub: 'Emganwini Nedbank Innovation Hub',
    author: 'Tonde',
    timestamp: new Date().toISOString()
  });
});

// User & Auth mock routes
app.post('/api/auth/register', (req, res) => {
  const { email, fullName } = req.body;
  res.status(201).json({
    success: true,
    token: 'jwt-sprint2-token-' + Date.now(),
    user: { id: 1, email, fullName, role: 'MERCHANT' }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  res.status(200).json({
    success: true,
    token: 'jwt-sprint2-token-' + Date.now(),
    user: { id: 1, email, fullName: email.split('@')[0], role: 'MERCHANT' }
  });
});

// Posts CRUD
let posts = [
  { id: 1, title: 'Umguza Vegetable Bulk Crate', content: 'Fresh organic greens ready for CBD dispatch.', price: 15.00, createdAt: new Date().toISOString() }
];

app.get('/api/posts', (req, res) => res.json({ success: true, data: posts }));
app.post('/api/posts', (req, res) => {
  const newPost = { id: posts.length + 1, ...req.body, createdAt: new Date().toISOString() };
  posts.push(newPost);
  res.status(201).json({ success: true, data: newPost });
});
app.put('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = posts.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Post not found' });
  posts[idx] = { ...posts[idx], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: posts[idx] });
});
app.delete('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== id);
  res.status(204).send();
});

// AI & RAG Endpoints
app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  res.json({
    success: true,
    reply: `KuvakaBot Advisory: Received "${message}". Your transaction frequency qualifies you for Nedbank Tier A working capital.`
  });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Sprint 2 Backend running on port ${PORT}`));
}

module.exports = app;
