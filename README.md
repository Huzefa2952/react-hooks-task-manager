# Task Manager

A React application for managing tasks with add, complete, and search functionality.

## Features

-  Add new tasks using a form
-  Mark tasks as complete/incomplete
-  Search and filter tasks dynamically
-  Global state management with React Context
-  Persistent data storage with JSON backend

## Technologies Used

- **React** - Frontend framework
- **React Hooks** - State management (`useState`, `useContext`, `useRef`, `useId`)
- **JSON Server** - Backend API for data persistence
- **Vitest** - Testing framework

## Getting Started

### Prerequisites
- Node.js installed on your machine

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd react-hooks-task-manager-lab
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. In a separate terminal, start the backend server
```bash
npm run server
```

5. Open your browser to `http://localhost:5173`

## Usage

### Adding Tasks
1. Type your task in the "Add a new task..." input field
2. Click "Add Task" or press Enter
3. Your task will appear in the list below

### Completing Tasks
- Click the "Complete" button next to any task to mark it as done
- Completed tasks will have a strikethrough effect
- Click "Undo" to mark a task as incomplete

### Searching Tasks
- Use the search bar to filter tasks by title
- Search is case-insensitive and updates in real-time

## Architecture

The application uses React hooks for different purposes:

- **`useContext`** - Global state management for tasks and search functionality
- **`useRef`** - Reference to search input without causing re-renders
- **`useId`** - Generates unique IDs for form inputs (accessibility)
- **`useState`** - Local component state management

## Testing

Run the test suite:
```bash
npm run test
```

The application includes comprehensive tests for:
- Initial task loading
- Adding new tasks
- Task completion toggling
- Search functionality


## API Endpoints

The application interacts with a JSON server backend:

- `GET /tasks` - Fetch all tasks
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update a task

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests to ensure everything works
5. Submit a pull request
