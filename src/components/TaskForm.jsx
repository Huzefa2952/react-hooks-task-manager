import React, { useState, useId } from 'react';
import { useTaskContext } from '../context/TaskContext';

function TaskForm() {
  const [taskName, setTaskName] = useState('');
  const { addTask } = useTaskContext();
  const taskInputId = useId(); // Generate unique ID for accessibility

  function handleSubmit(e) {
    e.preventDefault();
    if (taskName.trim() === '') return;
    
    console.log('Submitting task:', taskName); // Debug log
    addTask(taskName);
    setTaskName(''); // Clear the form after submission
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={taskInputId}>New Task:</label>
      <input
        id={taskInputId}
        type="text"
        placeholder="Add a new task..."
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;