import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the TaskContext
export const TaskContext = createContext();

// TaskProvider component to manage global state
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch tasks from backend on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch tasks from the backend
  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:3001/tasks');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  // Add a new task
  const addTask = async (taskTitle) => {
    if (taskTitle.trim() === '') return;

    // Generate ID immediately for better UX
    const taskWithId = {
      title: taskTitle,
      completed: false,
      id: Date.now() // Generate ID immediately
    };

    // Add to local state immediately
    setTasks(prevTasks => [...prevTasks, taskWithId]);

    // Try to sync with backend but don't block UI
    try {
      const response = await fetch('http://localhost:3001/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskWithId),
      });

      if (response.ok) {
        const savedTask = await response.json();
        // Update with server-provided ID if different
        if (savedTask.id !== taskWithId.id) {
          setTasks(prevTasks => 
            prevTasks.map(task => 
              task.id === taskWithId.id ? savedTask : task
            )
          );
        }
      }
    } catch (error) {
      console.error('Error syncing task with backend:', error);
      // Task is already in local state, so no need to do anything
    }
  };

  // Toggle task completion status
  const toggleComplete = async (taskId) => {
    const taskToUpdate = tasks.find(task => task.id === taskId);
    if (!taskToUpdate) return;

    const updatedTask = {
      ...taskToUpdate,
      completed: !taskToUpdate.completed
    };

    // Update local state immediately for better UX
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? updatedTask : task
      )
    );

    try {
      // Update in backend
      const response = await fetch(`http://localhost:3001/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedTask),
      });

      if (!response.ok) {
        // Revert local state if backend update fails
        setTasks(prevTasks =>
          prevTasks.map(task =>
            task.id === taskId ? taskToUpdate : task
          )
        );
      }
    } catch (error) {
      console.error('Error updating task:', error);
      // Revert local state if request fails
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === taskId ? taskToUpdate : task
        )
      );
    }
  };

  // Filter tasks based on search query
  const filterTasks = (searchQuery) => {
    if (!searchQuery || !Array.isArray(tasks)) return tasks || [];
    return tasks.filter(task =>
      task && task.title && task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const contextValue = {
    tasks,
    addTask,
    toggleComplete,
    filterTasks,
    searchQuery,
    setSearchQuery
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
}

// Custom hook to use TaskContext
export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};