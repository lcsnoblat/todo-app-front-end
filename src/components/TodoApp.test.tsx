import { render, screen, fireEvent } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { TodoApp } from './TodoApp';

beforeEach(() => {
  localStorage.clear();
});

describe('TodoApp', () => {
  test('renders todo app with initial empty state', () => {
    render(<TodoApp />);

    expect(screen.getByText('Todo List')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Add a new todo...')).toBeInTheDocument();
    expect(screen.getByText('No todos yet')).toBeInTheDocument();
  });

  test('adds a new todo', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    await user.type(input, 'Test todo');
    await user.click(addButton);

    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  test('adds todo with Enter key', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByPlaceholderText('Add a new todo...');

    await user.type(input, 'Test todo{enter}');

    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  test('toggles todo completion', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    await user.type(input, 'Test todo{enter}');

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    const todoText = screen.getByText('Test todo');
    expect(todoText.closest('.MuiListItemText-root')).toHaveStyle('text-decoration: line-through');
  });

  test('deletes a todo', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    await user.type(input, 'Test todo{enter}');

    expect(screen.getByText('Test todo')).toBeInTheDocument();

    const deleteButton = screen.getByTestId('delete-button');
    await user.click(deleteButton);

    expect(screen.queryByText('Test todo')).not.toBeInTheDocument();
    expect(screen.getByText('No todos yet')).toBeInTheDocument();
  });

  test('prevents adding empty todos', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    expect(addButton).toBeDisabled();

    await user.type(input, '   ');
    expect(addButton).toBeDisabled();
  });

  test('sorts active todos first', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByPlaceholderText('Add a new todo...');

    // Add todos
    await user.type(input, 'First todo{enter}');
    await user.type(input, 'Second todo{enter}');

    // Since the sortTodos function sorts newest first for uncompleted todos,
    // "Second todo" should appear first initially
    let todoTexts = screen.getAllByText(/^(First|Second) todo$/);
    expect(todoTexts[0]).toHaveTextContent('Second todo'); // Newest first
    expect(todoTexts[1]).toHaveTextContent('First todo');  // Older second

    // Complete the first displayed todo ("Second todo")
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]); // This completes "Second todo"

    // Now "First todo" (active) should appear first, "Second todo" (completed) second
    todoTexts = screen.getAllByText(/^(First|Second) todo$/);
    expect(todoTexts[0]).toHaveTextContent('First todo');   // Active first
    expect(todoTexts[1]).toHaveTextContent('Second todo');  // Completed second
  });
});