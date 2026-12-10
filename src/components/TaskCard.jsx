import { useState } from "react";
function TaskCard({ title, done, priority, onToggle, onDelete, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  function handleSave() {
    const neuerTitel = editTitle.trim();
    if (!neuerTitel) return;
    onSave(neuerTitel);
    setIsEditing(false);
  }
  return (
    <li className={done ? "task task--done" : "task"}>
      <input type="checkbox" checked={done} onChange={onToggle} />
      {isEditing ? (
        <input
          autoFocus
          type="text"
          className="task__title"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSave();
            }
            if (e.key === "Escape") {
              setEditTitle(title);
              setIsEditing(false);
            }
          }}
        />
      ) : (
        <span className="task__title">{title}</span>
      )}
      <span className={"task__prio task__prio--" + priority}>{priority}</span>
      {isEditing && (
        <button type="button" className="task__save" onClick={handleSave}>
          Speichern
        </button>
      )}
      <button
        type="button"
        className="task__edit"
        disabled={isEditing}
        onClick={() => {
          setEditTitle(title);
          setIsEditing(true);
        }}
      >
        Editieren
      </button>
      <button type="button" className="task__delete" onClick={onDelete}>
        Löschen
      </button>
    </li>
  );
}
export default TaskCard;
