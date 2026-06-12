import React, { useState, useEffect } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import './Dashboard.css';

function Dashboard({ onLogout, theme, setTheme }) {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchTasks();

    // Setup Socket.io client
    const socketHost = process.env.NODE_ENV === 'production' ? window.location.origin : 'http://localhost:5001';
    const socket = io(socketHost);

    if (user && (user.id || user._id)) {
      socket.emit('join', user.id || user._id);
    }

    // Real-time events
    socket.on('task_created', (newTask) => {
      setTasks((prevTasks) => {
        if (prevTasks.some((t) => t._id === newTask._id)) return prevTasks;
        return [newTask, ...prevTasks];
      });
    });

    socket.on('task_updated', (updatedTask) => {
      setTasks((prevTasks) =>
        prevTasks.map((t) => (t._id === updatedTask._id ? updatedTask : t))
      );
    });

    socket.on('task_deleted', (deletedId) => {
      setTasks((prevTasks) => prevTasks.filter((t) => t._id !== deletedId));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/tasks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleAddTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`/api/tasks/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(tasks.filter((task) => task._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleTaskSaved = (newTask) => {
    if (editingTask) {
      setTasks(tasks.map((task) => (task._id === newTask._id ? newTask : task)));
    } else {
      setTasks([newTask, ...tasks]);
    }
    setShowForm(false);
    setEditingTask(null);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const taskStats = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Task Manager</h1>
          <div className="header-actions">
            <button 
              className="btn-theme-toggle" 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <span className="user-name">Hello, {user?.name}</span>
            <button onClick={onLogout} className="btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{taskStats.total}</h3>
            <p>Total Tasks</p>
          </div>
          <div className="stat-card pending">
            <h3>{taskStats.pending}</h3>
            <p>Pending</p>
          </div>
          <div className="stat-card in-progress">
            <h3>{taskStats.inProgress}</h3>
            <p>In Progress</p>
          </div>
          <div className="stat-card completed">
            <h3>{taskStats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="actions-bar">
          <button onClick={handleAddTask} className="btn-primary">
            + Add New Task
          </button>
          <div className="filter-buttons">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={filter === 'pending' ? 'active' : ''}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button
              className={filter === 'in-progress' ? 'active' : ''}
              onClick={() => setFilter('in-progress')}
            >
              In Progress
            </button>
            <button
              className={filter === 'completed' ? 'active' : ''}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        </div>

        {showForm && (
          <TaskForm
            task={editingTask}
            onSave={handleTaskSaved}
            onCancel={() => {
              setShowForm(false);
              setEditingTask(null);
            }}
          />
        )}

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;
