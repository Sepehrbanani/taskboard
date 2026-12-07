function TaskCard({ title, done, onToggle }) {
  // Debuging...
  // console.log(title);
  return (
    <li className={done ? "task task--done" : "task"}>
      <input type="checkbox" checked={done} onChange={onToggle} />
      <span className="task__title">{title}</span>
      {done && <span className="task__badge">erledigt</span>}
    </li>
  );
}

export default TaskCard;
