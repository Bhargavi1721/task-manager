const mongoose = require('mongoose');
require('dotenv').config();

console.log('Testing connection to:', process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager');
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 3000
})
.then(() => {
  console.log('SUCCESS: Connected to MongoDB!');
  process.exit(0);
})
.catch((err) => {
  console.error('FAILED: Could not connect to MongoDB:', err.message);
  process.exit(1);
});
