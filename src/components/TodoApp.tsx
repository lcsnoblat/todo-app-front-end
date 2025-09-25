import React, { useState, useCallback } from 'react';
import {
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Checkbox,
  Paper,
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import type { Todo } from '../types/todo';
import { useLocalStorage } from '../hooks/useLocalStorage';

const theme = createTheme({
  palette: {
    background: {
      default: '#f5f5f5',
    },
  },
});

const sortTodos = (todoList: readonly Todo[]): Todo[] => {
  return [...todoList].sort((firstTodo: Todo, secondTodo: Todo): number => {
    // Active todos should come first
    if (firstTodo.completed !== secondTodo.completed) {
      return firstTodo.completed ? 1 : -1;
    }

    // For completed todos, sort by completion timestamp (most recent first)
    if (firstTodo.completed && secondTodo.completed) {
      const firstCompletedAt: number = firstTodo.completedAt ?? 0;
      const secondCompletedAt: number = secondTodo.completedAt ?? 0;
      return secondCompletedAt - firstCompletedAt;
    }

    // For active todos, sort by creation timestamp (most recent first)
    return secondTodo.createdAt - firstTodo.createdAt;
  });
};

type TodoAppProps = object

export const TodoApp: React.FC<TodoAppProps> = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [inputValue, setInputValue] = useState<string>('');

  const addTodo = useCallback((): void => {
    const trimmedInput: string = inputValue.trim();
    if (trimmedInput) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: trimmedInput,
        completed: false,
        createdAt: Date.now(),
      };
      setTodos((prevTodos: Todo[]) => [...prevTodos, newTodo]);
      setInputValue('');
    }
  }, [inputValue, setTodos]);

  const toggleTodo = useCallback((todoId: string): void => {
    setTodos((prevTodos: Todo[]) =>
      prevTodos.map((todo: Todo): Todo =>
        todo.id === todoId
          ? {
              ...todo,
              completed: !todo.completed,
              completedAt: !todo.completed ? Date.now() : undefined,
            }
          : todo
      )
    );
  }, [setTodos]);

  const deleteTodo = useCallback((todoId: string): void => {
    setTodos((prevTodos: Todo[]) =>
      prevTodos.filter((todo: Todo): boolean => todo.id !== todoId)
    );
  }, [setTodos]);

  const handleInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(event.target.value);
  }, []);

  const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      addTodo();
    }
  }, [addTodo]);

  const sortedTodos: readonly Todo[] = sortTodos(todos);

  const isAddButtonDisabled: boolean = !inputValue.trim();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          width: '100vw',
          backgroundColor: 'background.default',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 2,
          boxSizing: 'border-box',
          position: 'fixed',
          top: 0,
          left: 0,
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 600,
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            align="center"
            sx={{
              color: 'text.primary',
              fontWeight: 600,
              mb: 4
            }}
          >
            Todo List
          </Typography>

          <Paper
            elevation={3}
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 2
            }}
          >
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Add a new todo..."
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                size="medium"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  },
                }}
              />
              <Button
                variant="contained"
                onClick={addTodo}
                startIcon={<Add />}
                disabled={isAddButtonDisabled}
                size="large"
                sx={{
                  borderRadius: 2,
                  px: 3,
                  minWidth: 'auto',
                }}
              >
                Add
              </Button>
            </Box>
          </Paper>

          <Paper
            elevation={3}
            sx={{
              borderRadius: 2,
              overflow: 'hidden'
            }}
          >
            <List disablePadding>
              {sortedTodos.length === 0 ? (
                <ListItem sx={{ py: 4 }}>
                  <ListItemText
                    primary="No todos yet"
                    secondary="Add your first todo above"
                    sx={{
                      textAlign: 'center',
                      '& .MuiListItemText-primary': {
                        fontSize: '1.1rem',
                        color: 'text.secondary',
                        fontWeight: 500,
                      },
                      '& .MuiListItemText-secondary': {
                        fontSize: '0.9rem',
                      },
                    }}
                  />
                </ListItem>
              ) : (
                sortedTodos.map((currentTodo: Todo, index: number) => (
                  <ListItem
                    key={currentTodo.id}
                    divider={index < sortedTodos.length - 1}
                    secondaryAction={
                      <IconButton
                        edge="end"
                        onClick={() => deleteTodo(currentTodo.id)}
                        color="error"
                        data-testid="delete-button"
                        size="medium"
                        sx={{
                          '&:hover': {
                            backgroundColor: 'error.lighter',
                          },
                        }}
                      >
                        <Delete />
                      </IconButton>
                    }
                    sx={{
                      py: 2,
                      '&:hover': {
                        backgroundColor: 'action.hover',
                      },
                    }}
                  >
                    <ListItemIcon>
                      <Checkbox
                        checked={currentTodo.completed}
                        onChange={() => toggleTodo(currentTodo.id)}
                        color="primary"
                        size="medium"
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={currentTodo.text}
                      sx={{
                        textDecoration: currentTodo.completed ? 'line-through' : 'none',
                        opacity: currentTodo.completed ? 0.6 : 1,
                        '& .MuiListItemText-primary': {
                          fontSize: '1rem',
                          fontWeight: currentTodo.completed ? 400 : 500,
                        },
                      }}
                    />
                  </ListItem>
                ))
              )}
            </List>
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
};