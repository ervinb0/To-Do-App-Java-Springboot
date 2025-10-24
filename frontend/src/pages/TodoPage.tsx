import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import { isDueSoon, isOverdue } from '../utils/dateUtils';


interface TodoPageProps {
  logout: () => void;
  token: string | null;
}

interface Todo {
  id: number;
  title: string;
  description: string;
  date: string;
  folder: string;
  completed: boolean;
  priority?: string;
}


export default function TodoPage({ logout, token }: TodoPageProps) {
  const navigate = useNavigate();

  // Redirect to login if no token (logged out)
  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    logout();
    // navigate('/login'); // optional because useEffect above handles it
  };

  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [folder, setFolder] = useState('');
  const [priority, setPriority] = useState(''); // Added for priority levels feature
  const [editingTodoId, setEditingTodoId] = useState<number | null>(null);
  const [editedTodo, setEditedTodo] = useState<Partial<Todo>>({});
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'incomplete'>('all');
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState(''); // Added for search functionality
  const [filterPriority, setFilterPriority] = useState<string | null>(null);
  const [addError, setAddError] = useState('');
  const [editError, setEditError] = useState('');

  useEffect(() => {
    if (!token) return; // Don't fetch if no token

    // Build URL with filter parameters
    let url = 'http://localhost:8080/api/todos';
    const params = new URLSearchParams();
    
    // Add status parameter if not 'all'
    if (filterStatus !== 'all') {
      params.append('status', filterStatus);
    }
    
    // Add priority parameter if selected
    if (filterPriority !== null) {
      params.append('priority', filterPriority);
    }
    
    // Append parameters to URL if any exist
    const queryString = params.toString();
    if (queryString) {
      url += `?${queryString}`;
    }

    fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch todos');
        return res.json();
      })
      .then((data) => setTodos(data))
      .catch((err) => console.error('Error fetching todos:', err));
  }, [token, filterStatus, filterPriority]); // Added dependencies to re-fetch when filters change

  const handleAdd = () => {
    if (title.trim() === '' || date.trim() === '') {
      setAddError('Title and Date are required.');
      return;
    }
    setAddError('');

    // Include priority field when creating a new todo_item - Added for priority levels feature
    const todo = { title, description, date, folder, priority, completed: false };

    fetch('http://localhost:8080/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(todo),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to add todo');
        return res.json();
      })
      .then((savedTodo) => {
        console.log('✅ Todo successfully added:', savedTodo);
        setTodos((prev) => [...prev, savedTodo]);
        setTitle('');
        setDescription('');
        setDate('');
        setFolder('');
        setPriority('');
      })
      .catch((err) => console.error('Error adding todo:', err));
  };

  const handleToggleComplete = (todo: Todo) => {
    const updated = { ...todo, completed: !todo.completed };

    fetch(`http://localhost:8080/api/todos/${todo.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updated),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to update todo');
        return res.json();
      })
      .then((updatedTodo) => {
        setTodos((prev) => prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t)));
      })
      .catch((err) => console.error('Error updating todo:', err));
  };

  const handleDelete = (id: number) => {
    fetch(`http://localhost:8080/api/todos/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to delete todo');
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
      })
      .catch((err) => console.error('Error deleting todo:', err));
  };

  const startEditing = (todo: Todo) => {
    setEditingTodoId(todo.id);
    setEditedTodo({
      title: todo.title,
      description: todo.description,
      date: todo.date,
      folder: todo.folder,
      priority: todo.priority,
    });
  };

  const handleSaveEdit = (id: number) => {
    const { title, date } = editedTodo;
    if (!title || title.trim() === '' || !date || date.trim() === '') {
      setEditError('Title and Date are required.');
      return;
    }
    setEditError('');

    fetch(`http://localhost:8080/api/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...editedTodo, id }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to update todo');
        return res.json();
      })
      .then((updated) => {
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, ...updated } : todo)));
        setEditingTodoId(null);
      })
      .catch((err) => console.error('Error updating todo:', err));
  };

  const filteredTodos = todos.filter((todo) => {
    // Filter by folder
    const folderMatch = selectedFolder === null || todo.folder === selectedFolder;
    
    // Filter by search term - Added for search functionality
    const searchMatch = searchTerm === '' || 
      todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (todo.description && todo.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return folderMatch && searchMatch;
  });

  const uniqueFolders = Array.from(new Set(todos.map((todo) => todo.folder).filter(Boolean)));

  return (
    <div className="app-container">
      <Sidebar folders={uniqueFolders} selectedFolder={selectedFolder} onSelect={setSelectedFolder} />

      <div className="main-content">
        <h1>My Todos</h1>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
        
        {/* Search input - Added for search functionality */}
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search todos..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <TodoForm
          title={title}
          description={description}
          date={date}
          folder={folder}
          priority={priority}
          error={addError}
          onChange={(field, value) => {
            if (field === 'title') setTitle(value);
            else if (field === 'description') setDescription(value);
            else if (field === 'date') setDate(value);
            else if (field === 'folder') setFolder(value);
            else if (field === 'priority') setPriority(value);
          }}
          onSubmit={handleAdd}
        />

        <div className="filter-section">
          {/* Status filter controls */}
          <div className="filter-controls">
            <span className="filter-label">Status:</span>
            <button onClick={() => setFilterStatus('all')} className={filterStatus === 'all' ? 'active' : ''}>All</button>
            <button onClick={() => setFilterStatus('completed')} className={filterStatus === 'completed' ? 'active' : ''}>Completed</button>
            <button onClick={() => setFilterStatus('incomplete')} className={filterStatus === 'incomplete' ? 'active' : ''}>Incomplete</button>
          </div>
          
          {/* Priority filter controls - Added for priority filtering */}
          <div className="filter-controls">
            <span className="filter-label">Priority:</span>
            <button onClick={() => setFilterPriority(null)} className={filterPriority === null ? 'active' : ''}>All</button>
            <button onClick={() => setFilterPriority('HIGH')} className={filterPriority === 'HIGH' ? 'active' : ''}>
              <span className="priority-high">High</span>
            </button>
            <button onClick={() => setFilterPriority('MEDIUM')} className={filterPriority === 'MEDIUM' ? 'active' : ''}>
              <span className="priority-medium">Medium</span>
            </button>
            <button onClick={() => setFilterPriority('LOW')} className={filterPriority === 'LOW' ? 'active' : ''}>
              <span className="priority-low">Low</span>
            </button>
            <button onClick={() => setFilterPriority('NONE')} className={filterPriority === 'NONE' ? 'active' : ''}>
              No Priority
            </button>
          </div>
        </div>

        <div className="todo-notes">
          {filteredTodos.length === 0 && <p>No todos found.</p>}
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              isEditing={editingTodoId === todo.id}
              editedTodo={editedTodo}
              onToggle={() => handleToggleComplete(todo)}
              onDelete={() => handleDelete(todo.id)}
              onEditStart={() => startEditing(todo)}
              onEditCancel={() => setEditingTodoId(null)}
              onEditSave={() => handleSaveEdit(todo.id)}
              onEditChange={(field, value) =>
                setEditedTodo((prev) => ({ ...prev, [field]: value }))
              }
              isDueSoon={isDueSoon}
              isOverdue={isOverdue}
              error={editError}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
