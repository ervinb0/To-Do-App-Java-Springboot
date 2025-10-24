import { render, screen, waitFor, within } from '@testing-library/react';
import App from './App';
import userEvent from '@testing-library/user-event';

// ✅ Simulate a logged-in user
beforeEach(() => {
  localStorage.setItem('token', 'mock-token');
  fetchMock.resetMocks();
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  localStorage.clear();
  jest.restoreAllMocks();
});

test('renders Add button after login', async () => {
  fetchMock.mockResponseOnce(JSON.stringify([]));
  render(<App />);
  await waitFor(() => {
    expect(screen.getByText(/Add/i)).toBeInTheDocument();
  });
});

test('fetches and displays todos', async () => {
  const todos = [
    { id: 1, title: 'Buy milk', description: '', date: '2025-06-01', folder: '', completed: false },
    { id: 2, title: 'Walk dog', description: '', date: '2025-06-02', folder: '', completed: true }
  ];
  fetchMock.mockResponseOnce(JSON.stringify(todos));
  render(<App />);
  await waitFor(() => {
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByText('Walk dog')).toBeInTheDocument();
  });
});

test('adds a todo', async () => {
  fetchMock.mockResponseOnce(JSON.stringify([]));
  render(<App />);
  await userEvent.type(screen.getByPlaceholderText(/Title/i), 'Study');
  await userEvent.type(screen.getByPlaceholderText(/Description/i), 'Math homework');
  await userEvent.type(screen.getByPlaceholderText(/Folder/i), 'School');
  await userEvent.type(screen.getByLabelText(/Due Date/i), '2025-06-05');

  fetchMock.mockResponseOnce(JSON.stringify({
    id: 3,
    title: 'Study',
    description: 'Math homework',
    date: '2025-06-05',
    folder: 'School',
    completed: false
  }));

  await userEvent.click(screen.getByText(/Add/i));
  await waitFor(() => {
    expect(screen.getByText('Study')).toBeInTheDocument();
  });
});

test('toggles completion status', async () => {
  const todo = { id: 1, title: 'Call Mom', description: '', date: '2025-06-02', folder: '', completed: false };
  fetchMock.mockResponseOnce(JSON.stringify([todo]));
  render(<App />);
  await waitFor(() => screen.getByText('Call Mom'));
  fetchMock.mockResponseOnce(JSON.stringify({ ...todo, completed: true }));
  await userEvent.click(screen.getByRole('checkbox'));
  const note = screen.getByText('Call Mom').closest('.todo-note');
  expect(note).toHaveClass('completed');
});

test('deletes a todo', async () => {
  const todo = { id: 1, title: 'Buy groceries', description: '', date: '2025-06-03', folder: '', completed: false };
  fetchMock.mockResponseOnce(JSON.stringify([todo]));
  render(<App />);
  await waitFor(() => screen.getByText('Buy groceries'));
  fetchMock.mockResponseOnce('', { status: 200 });
  await userEvent.click(screen.getByRole('button', { name: /🗑/i }));
  await waitFor(() => {
    expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument();
  });
});

test('shows overdue warning', async () => {
  const todo = { id: 1, title: 'Overdue', description: '', date: '2020-01-01', folder: '', completed: false };
  fetchMock.mockResponseOnce(JSON.stringify([todo]));
  render(<App />);
  await waitFor(() => {
    expect(screen.getByText(/⚠️ Overdue!/)).toBeInTheDocument();
  });
});

test("logs error when fetching todos fails", async () => {
  fetchMock.mockRejectOnce(new Error("Fetch failed"));
  render(<App />);
  await waitFor(() => {
    expect(console.error).toHaveBeenCalledWith("Error fetching todos:", expect.any(Error));
  });
});

test("logs error when adding a todo fails", async () => {
  fetchMock.mockResponseOnce(JSON.stringify([])); // Initial load
  render(<App />);
  await userEvent.type(screen.getByPlaceholderText(/Title/i), "Test");
  await userEvent.type(screen.getByLabelText(/Due Date/i), "2025-06-10");
  fetchMock.mockRejectOnce(new Error("Add failed"));
  await userEvent.click(screen.getByText(/Add/i));
  await waitFor(() => {
    expect(console.error).toHaveBeenCalledWith("Error adding todo:", expect.any(Error));
  });
});

test("logs error when updating a todo fails", async () => {
  const todo = {
    id: 1,
    title: "Update test",
    description: "",
    date: "2025-06-02",
    folder: "",
    completed: false,
  };
  fetchMock.mockResponseOnce(JSON.stringify([todo]));
  render(<App />);
  await waitFor(() => screen.getByText("Update test"));
  await userEvent.click(screen.getByRole("button", { name: /✏️/i }));
  fetchMock.mockRejectOnce(new Error("Update failed"));
  await userEvent.click(screen.getByRole("button", { name: /💾/i }));
  await waitFor(() => {
    expect(console.error).toHaveBeenCalledWith("Error updating todo:", expect.any(Error));
  });
});

test("logs error when deleting a todo fails", async () => {
  const todo = {
    id: 1,
    title: "Delete test",
    description: "",
    date: "2025-06-02",
    folder: "",
    completed: false,
  };
  fetchMock.mockResponseOnce(JSON.stringify([todo]));
  render(<App />);
  await waitFor(() => screen.getByText("Delete test"));
  fetchMock.mockRejectOnce(new Error("Delete failed"));
  await userEvent.click(screen.getByRole("button", { name: /🗑/i }));
  await waitFor(() => {
    expect(console.error).toHaveBeenCalledWith("Error deleting todo:", expect.any(Error));
  });
});

test("renders empty date and folder fields when editedTodo has no values", async () => {
  const todo = {
    id: 1,
    title: "No Date/Folder",
    description: "",
    date: "",
    folder: "",
    completed: false,
  };

  fetchMock.mockResponseOnce(JSON.stringify([todo]));
  render(<App />);

  await waitFor(() => screen.getByText("No Date/Folder"));
  await userEvent.click(screen.getByRole("button", { name: /✏️/i }));
  await waitFor(() => screen.getByRole("button", { name: /💾 Save/i }));

  const editTodo = screen.getByDisplayValue("No Date/Folder").closest(".todo-note") as HTMLElement;

  const dateInput = editTodo.querySelector('input[type="date"]') as HTMLInputElement;
  const folderInput = within(editTodo).getByPlaceholderText(/Folder/i);

  expect(dateInput).toHaveValue("");
  expect(folderInput).toHaveValue("");
});


test("shows overdue warning for overdue incomplete todo", async () => {
  const overdueTodo = {
    id: 1,
    title: "Overdue Task",
    description: "",
    date: "2020-01-01",
    folder: "",
    completed: false,
  };
  fetchMock.mockResponseOnce(JSON.stringify([overdueTodo]));
  render(<App />);
  await waitFor(() => {
    expect(screen.getByText("Overdue Task")).toBeInTheDocument();
    expect(screen.getByText(/⚠️ Overdue!/)).toBeInTheDocument();
  });
});

test("filter buttons update active class correctly", async () => {
  fetchMock.mockResponseOnce(JSON.stringify([
    { id: 1, title: "Task 1", completed: true, description: "", date: "2025-06-02", folder: "Work" },
    { id: 2, title: "Task 2", completed: false, description: "", date: "2025-06-03", folder: "Personal" },
  ]));

  render(<App />);
  await waitFor(() => screen.getByText("Task 1"));

  const allBtn = screen.getByRole("button", { name: /^All$/i });
  const completedBtn = screen.getByRole("button", { name: /Completed/i });
  const incompleteBtn = screen.getByRole("button", { name: /Incomplete/i });

  expect(allBtn).toHaveClass("active");

  await userEvent.click(completedBtn);
  expect(completedBtn).toHaveClass("active");

  await userEvent.click(incompleteBtn);
  expect(incompleteBtn).toHaveClass("active");

  await userEvent.click(allBtn);
  expect(allBtn).toHaveClass("active");
});



test("filters todos by folder via sidebar", async () => {
  const todos = [
    {
      id: 1,
      title: "Work Task",
      description: "",
      date: "2025-06-05",
      folder: "Work",
      completed: false,
    },
    {
      id: 2,
      title: "Personal Task",
      description: "",
      date: "2025-06-06",
      folder: "Personal",
      completed: false,
    },
  ];

  fetchMock.mockResponseOnce(JSON.stringify(todos));
  render(<App />);

  await waitFor(() => {
    expect(screen.getByText("Work Task")).toBeInTheDocument();
    expect(screen.getByText("Personal Task")).toBeInTheDocument();
  });

  // Click the 'Work' folder in the sidebar
  const sidebar = screen.getByText("All Folders").closest("ul")!;
  const workFolderBtn = within(sidebar).getByText("Work");
  await userEvent.click(workFolderBtn);

  expect(screen.getByText("Work Task")).toBeInTheDocument();
  expect(screen.queryByText("Personal Task")).not.toBeInTheDocument();
});


test('filters completed and incomplete todos', async () => {
  const todos = [
    { id: 1, title: 'Task A', description: '', date: '2025-06-01', folder: '', completed: false },
    { id: 2, title: 'Task B', description: '', date: '2025-06-01', folder: '', completed: true }
  ];
  fetchMock.mockResponseOnce(JSON.stringify(todos));
  render(<App />);

  await waitFor(() => {
    expect(screen.getByText('Task A')).toBeInTheDocument();
    expect(screen.getByText('Task B')).toBeInTheDocument();
  });

  await userEvent.click(screen.getByText('Completed'));
  expect(screen.queryByText('Task A')).not.toBeInTheDocument();
  expect(screen.getByText('Task B')).toBeInTheDocument();

  await userEvent.click(screen.getByText('Incomplete'));
  expect(screen.getByText('Task A')).toBeInTheDocument();
  expect(screen.queryByText('Task B')).not.toBeInTheDocument();

  await userEvent.click(screen.getByText('All'));
  expect(screen.getByText('Task A')).toBeInTheDocument();
  expect(screen.getByText('Task B')).toBeInTheDocument();
});

test("edits a todo item", async () => {
  const todo = {
    id: 1,
    title: "Original Title",
    description: "Original Desc",
    date: "2025-06-10",
    folder: "Work",
    completed: false,
  };

  fetchMock.mockResponseOnce(JSON.stringify([todo]));
  render(<App />);

  // Wait for original todo to appear
  await waitFor(() => expect(screen.getByText("Original Title")).toBeInTheDocument());

  // Click the edit button
  const editButton = screen.getByRole('button', { name: /✏️/i });
  await userEvent.click(editButton);

  // Wait for edit mode to appear
  await waitFor(() => screen.getByRole("button", { name: /💾/i }));

  // Find the active edit container
  const editTodo = screen.getByDisplayValue("Original Title").closest(".todo-note") as HTMLElement;

  const titleInput = within(editTodo).getByPlaceholderText("Title");
  const descriptionInput = within(editTodo).getByPlaceholderText("Description");

  await userEvent.clear(titleInput);
  await userEvent.type(titleInput, "Updated Title");

  await userEvent.clear(descriptionInput);
  await userEvent.type(descriptionInput, "Updated Desc");

  fetchMock.mockResponseOnce(
    JSON.stringify({
      ...todo,
      title: "Updated Title",
      description: "Updated Desc",
    })
  );

  await userEvent.click(within(editTodo).getByRole("button", { name: /💾/i }));

  await waitFor(() => {
    expect(screen.getByText("Updated Title")).toBeInTheDocument();
    expect(screen.getByText("Updated Desc")).toBeInTheDocument();
  });
});

