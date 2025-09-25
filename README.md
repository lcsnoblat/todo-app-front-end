# React Todo List App

A simple, functional Todo List application built with React, TypeScript, Material-UI, and Vite.

## Features

- ✅ Add new todo items
- ✅ Mark todos as completed/uncompleted
- ✅ Delete todos
- ✅ Persistent storage using localStorage
- ✅ Active todos shown first, completed ones after
- ✅ Timestamps for creation and completion
- ✅ Clean, responsive Material-UI design
- ✅ Comprehensive test coverage

## Technology Stack

- **React 19** with TypeScript
- **Vite** for development and building
- **Material-UI (MUI)** for components and styling
- **Vitest** and React Testing Library for testing
- **ESLint** for code quality

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or next available port)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── TodoApp.tsx        # Main todo application component
│   └── TodoApp.test.tsx   # Component tests
├── hooks/
│   └── useLocalStorage.ts # Custom hook for localStorage
├── types/
│   └── todo.ts           # TypeScript interfaces
├── test/
│   └── setup.ts          # Test configuration
├── App.tsx               # Root application component
└── main.tsx              # Application entry point
```

## Implementation Notes

- **State Management**: Uses React hooks (useState) with a custom localStorage hook
- **Sorting Logic**: Active todos are displayed first, then completed todos sorted by completion timestamp
- **Data Persistence**: All todos are automatically saved to localStorage
- **TypeScript**: Comprehensive type safety with proper interfaces
- **Testing**: Unit tests cover all major functionality
- **Clean Code**: Simple, readable components following React best practices

## Trade-offs and Design Decisions

1. **State Management**: Used React's built-in state management instead of Redux/Context API for simplicity
2. **Styling**: Chose Material-UI for rapid development and consistent design
3. **Testing**: Focused on core functionality rather than 100% coverage
4. **Architecture**: Kept components simple and co-located related functionality
