import React from 'react';
import './TodoItem.css';

const TodoItem = ({ task, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <span 
        className="task-text" 
        onClick={onToggle}
        style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
      >
        {task.text}
      </span>
      <div className="task-actions">
        <button 
          className="complete-button" 
          onClick={onToggle}
          aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button 
          className="delete-button" 
          onClick={onDelete}
          aria-label="Delete task"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;