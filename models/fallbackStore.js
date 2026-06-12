const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, '../database.json');

function initDb() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ users: [], tasks: [] }, null, 2));
  }
}

function readDb() {
  initDb();
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  } catch (err) {
    return { users: [], tasks: [] };
  }
}

function writeDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function generateObjectId() {
  return Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
}

class QueryChain {
  constructor(data) {
    this.data = data;
  }

  sort(sortOptions) {
    if (Array.isArray(this.data) && sortOptions && sortOptions.createdAt) {
      const order = sortOptions.createdAt;
      this.data.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return order === -1 ? dateB - dateA : dateA - dateB;
      });
    }
    return this;
  }

  select(fields) {
    return this;
  }

  then(onFulfilled, onRejected) {
    return Promise.resolve(this.data).then(onFulfilled, onRejected);
  }
}

class User {
  constructor(data) {
    this.id = data.id || data._id || generateObjectId();
    this._id = this.id;
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.createdAt = data.createdAt || new Date().toISOString();
  }

  async save() {
    const db = readDb();
    
    // Hash password if it is not already hashed
    if (this.password && !this.password.startsWith('$2a$') && !this.password.startsWith('$2b$')) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }

    const index = db.users.findIndex(u => u._id === this._id);
    const userData = {
      _id: this._id,
      id: this.id,
      name: this.name,
      email: this.email,
      password: this.password,
      createdAt: this.createdAt
    };

    if (index >= 0) {
      db.users[index] = userData;
    } else {
      db.users.push(userData);
    }
    writeDb(db);
    return this;
  }

  async comparePassword(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
  }

  static findOne(query) {
    const db = readDb();
    const user = db.users.find(u => {
      if (query.email && u.email.toLowerCase() !== query.email.toLowerCase()) return false;
      return true;
    });
    return new QueryChain(user ? new User(user) : null);
  }

  static findById(id) {
    const db = readDb();
    const user = db.users.find(u => u._id === id || u.id === id);
    return new QueryChain(user ? new User(user) : null);
  }
}

class Task {
  constructor(data) {
    this._id = data._id || generateObjectId();
    this.title = data.title;
    this.description = data.description;
    this.status = data.status || 'pending';
    this.priority = data.priority || 'medium';
    this.dueDate = data.dueDate;
    this.userId = data.userId;
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
  }

  async save() {
    const db = readDb();
    this.updatedAt = new Date().toISOString();
    const index = db.tasks.findIndex(t => t._id === this._id);
    const taskData = {
      _id: this._id,
      title: this.title,
      description: this.description,
      status: this.status,
      priority: this.priority,
      dueDate: this.dueDate,
      userId: this.userId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };

    if (index >= 0) {
      db.tasks[index] = taskData;
    } else {
      db.tasks.push(taskData);
    }
    writeDb(db);
    return this;
  }

  static find(query) {
    const db = readDb();
    let tasks = db.tasks;
    if (query && query.userId) {
      tasks = tasks.filter(t => t.userId === query.userId);
    }
    const taskInstances = tasks.map(t => new Task(t));
    return new QueryChain(taskInstances);
  }

  static findById(id) {
    const db = readDb();
    const task = db.tasks.find(t => t._id === id);
    return new QueryChain(task ? new Task(task) : null);
  }

  static async findByIdAndUpdate(id, updateData, options) {
    const db = readDb();
    const index = db.tasks.findIndex(t => t._id === id);
    if (index === -1) return null;

    const currentTask = db.tasks[index];
    const updatedTask = {
      ...currentTask,
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    db.tasks[index] = updatedTask;
    writeDb(db);
    return new Task(updatedTask);
  }

  static async findByIdAndDelete(id) {
    const db = readDb();
    const initialLength = db.tasks.length;
    db.tasks = db.tasks.filter(t => t._id !== id);
    if (db.tasks.length !== initialLength) {
      writeDb(db);
      return { _id: id };
    }
    return null;
  }
}

module.exports = {
  User,
  Task
};
