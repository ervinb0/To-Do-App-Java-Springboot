interface SidebarProps {
  folders: string[];
  selectedFolder: string | null;
  onSelect: (folder: string | null) => void;
}

export default function Sidebar({ folders, selectedFolder, onSelect }: SidebarProps) {
  return (
    <div className="sidebar">
      <ul>
        <li className={!selectedFolder ? 'active' : ''} onClick={() => onSelect(null)}>All Folders</li>
        {folders.map((folder, idx) => (
          <li
            key={idx}
            className={selectedFolder === folder ? 'active' : ''}
            onClick={() => onSelect(folder)}
          >
            {folder}
          </li>
        ))}
      </ul>
    </div>
  );
}
