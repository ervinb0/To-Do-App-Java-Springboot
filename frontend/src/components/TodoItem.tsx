import { isDueSoon, isOverdue } from '../utils/dateUtils';

interface Todo {
  id: number;
  title: string;
  description: string;
  date: string;
  folder: string;
  completed: boolean;
  priority?: string; // Added for priority levels feature
}

interface TodoItemProps {
  todo: Todo;
  isEditing: boolean;
  editedTodo: Partial<Todo>;
  onToggle: () => void;
  onDelete: () => void;
  onEditStart: () => void;
  onEditCancel: () => void;
  onEditSave: () => void;
  onEditChange: (field: keyof Todo, value: string) => void;
  isDueSoon: (date: string) => boolean;
  isOverdue: (date: string) => boolean;
  error: string;
}

export default function TodoItem({
  todo,
  isEditing,
  editedTodo,
  onToggle,
  onDelete,
  onEditStart,
  onEditCancel,
  onEditSave,
  onEditChange,
  error,
}: TodoItemProps) {
  if (isEditing) {
    return (
      <div className="todo-note edit-mode">
        <input
          value={editedTodo.title || ''}
          onChange={(e) => onEditChange('title', e.target.value)}
          placeholder="Title"
        />
        <textarea
          value={editedTodo.description || ''}
          onChange={(e) => onEditChange('description', e.target.value)}
          placeholder="Description"
        />
        <input
          type="date"
          value={editedTodo.date || ''}
          onChange={(e) => onEditChange('date', e.target.value)}
        />
        <input
          value={editedTodo.folder || ''}
          onChange={(e) => onEditChange('folder', e.target.value)}
          placeholder="Folder"
        />
        
        {/* Priority dropdown - Added for priority levels feature */}
        <select 
          value={editedTodo.priority || ''} 
          onChange={(e) => onEditChange('priority', e.target.value)}
        >
          <option value="">Select Priority</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>
        
        {error && <p className="error-message">{error}</p>}
        <button onClick={onEditSave}>💾 Save</button>
        <button onClick={onEditCancel}>❌ Cancel</button>
      </div>
    );
  }

  return (
    <div
      className={`todo-note ${todo.completed ? 'completed' : ''} ${
        isDueSoon(todo.date) ? 'due-soon' : ''
      } ${todo.priority ? `priority-${todo.priority.toLowerCase()}` : ''}`}
    >
      <label>
        <input type="checkbox" checked={todo.completed} onChange={onToggle} />
        <strong>{todo.title}</strong>
      </label>
      <p>{todo.description}</p>
      <p>
        <strong>Due:</strong> {todo.date}
      </p>
      <p>
        <strong>Folder:</strong> {todo.folder}
      </p>
      {/* Priority display - Added for priority levels feature */}
      {todo.priority && (
        <p>
          <strong>Priority:</strong> 
          <span className={`priority-${todo.priority.toLowerCase()}`}>
            {todo.priority}
          </span>
        </p>
      )}
        {isDueSoon(todo.date) && !todo.completed && (
            <p className="due-soon">⏳ Due Soon!</p>
        )}
      {isOverdue(todo.date) && !todo.completed && (
        <p className="overdue">⚠️ Overdue!</p>
      )}
      <button onClick={onDelete}>🗑 Delete</button>
      <button onClick={onEditStart}>✏️ Edit</button>
    </div>
  );
}