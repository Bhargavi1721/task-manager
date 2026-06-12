const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Store io instance in app so it can be accessed in routes
app.set('io', io);

// Socket.io connection logic
io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);
  
  socket.on('join', (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined room`);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// MongoDB connection attempt
console.log('Connecting to database...');
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 2000 // Quick timeout to fall back fast
})
.then(() => {
  console.log('MongoDB connected successfully');
  process.env.USE_LOCAL_DB = 'false';
  startServer();
})
.catch((err) => {
  console.error('MongoDB connection error, falling back to local JSON database:', err.message);
  process.env.USE_LOCAL_DB = 'true';
  startServer();
});

function startServer() {
  // Load routes AFTER the database mode is determined so models evaluate the USE_LOCAL_DB env variable correctly
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/tasks', require('./routes/tasks'));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ 
      status: 'OK', 
      message: 'Server is running', 
      database: process.env.USE_LOCAL_DB === 'true' ? 'local-json' : 'mongodb' 
    });
  });

  const PORT = process.env.PORT || 5001;
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT} [Mode: ${process.env.USE_LOCAL_DB === 'true' ? 'JSON Local DB' : 'MongoDB'}]`);
  });
}
