import React from 'react';
import './TaskList.css';

function TaskList({ tasks, onEdit, onDelete }) {
  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'in-progress':
        return 'status-in-progress';
      case 'completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return '';
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="no-tasks">
        <p>No tasks found. Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className="task-card">
          <div className="task-header">
            <h3>{task.title}</h3>
            <div className="task-badges">
              <span className={`badge ${getStatusClass(task.status)}`}>
                {task.status.replace('-', ' ')}
              </span>
              <span className={`badge ${getPriorityClass(task.priority)}`}>
                {task.priority}
              </span>
            </div>
          </div>

          <p className="task-description">{task.description}</p>

          <div className="task-footer">
            <div className="task-date">
              <span className="date-label">Due:</span>
              <span>{formatDate(task.dueDate)}</span>
            </div>
            <div className="task-actions">
              <button onClick={() => onEdit(task)} className="btn-edit">
                Edit
              </button>
              <button onClick={() => onDelete(task._id)} className="btn-delete">
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
