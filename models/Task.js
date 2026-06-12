const mongoose = require('mongoose');

if (process.env.USE_LOCAL_DB === 'true') {
  module.exports = require('./fallbackStore').Task;
} else {
  const TaskSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    dueDate: {
      type: Date,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  });

  // Update the updatedAt field on save
  TaskSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
  });

  module.exports = mongoose.model('Task', TaskSchema);
}

