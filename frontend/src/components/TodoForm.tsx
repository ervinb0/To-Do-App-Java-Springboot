interface TodoFormProps {
  title: string;
  description: string;
  date: string;
  folder: string;
  priority?: string; // Added for priority levels feature
  error: string;
  onChange: (field: string, value: string) => void;
  onSubmit: () => void;
}

export default function TodoForm({
  title, description, date, folder, priority, error, onChange, onSubmit,
}: TodoFormProps) {
  return (
    <div className="todo-form">
      <input value={title}   data-testid="input-title" placeholder="Title" onChange={(e) => onChange('title', e.target.value)} />
      <textarea value={description}   data-testid="input-description" placeholder="Description" onChange={(e) => onChange('description', e.target.value)} />
      <label> Due Date
            <input type="date"   data-testid="input-date" value={date} onChange={(e) => onChange('date', e.target.value)} />
      </label>
      <input value={folder}   data-testid="input-folder" placeholder="Folder" onChange={(e) => onChange('folder', e.target.value)} />
      
      {/* Priority dropdown - Added for priority levels feature */}
      <select 
        value={priority || ''} 
        onChange={(e) => onChange('priority', e.target.value)}
        data-testid="input-priority"
      >
        <option value="">Select Priority</option>
        <option value="HIGH">High</option>
        <option value="MEDIUM">Medium</option>
        <option value="LOW">Low</option>
      </select>
      
      {error && <p className="error-message">{error}</p>}
      <button data-testid="add-button" onClick={onSubmit}>Add</button>
    </div>
  );
}
