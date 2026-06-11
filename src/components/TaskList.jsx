import React from 'react';
import { useTaskContext } from '../context/TaskContext';

function TaskList() {
  const { tasks, toggleComplete, searchQuery, filterTasks } = useTaskContext();
  
  // Filter tasks based on current search query
  const tasksToDisplay = searchQuery && searchQuery.trim() !== '' 
    ? filterTasks(searchQuery) 
    : tasks;

  // Add safety check for undefined tasks or tasks without proper structure
  if (!tasksToDisplay || !Array.isArray(tasksToDisplay)) {
    return <ul></ul>;
  }

  console.log('TaskList rendering with tasks:', tasksToDisplay); // Debug log

  return (
    <ul>
      {tasksToDisplay
        .filter(task => task && task.title) // Filter out invalid tasks
        .map((task, index) => (
        <li key={task.id || `task-${index}`}>
          <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.title}
          </span>
          <button 
            data-testid={task.id ? task.id.toString() : `temp-${index}`}
            onClick={() => task.id && toggleComplete(task.id)}
          >
            {task.completed ? 'Undo' : 'Complete'}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;