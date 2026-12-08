function TaskCard({ title, done, priority, onToggle }) {
  // Debuging...
  // console.log(title);
  return (
    <li className={done ? "task task--done" : "task"}>
      <input type="checkbox" checked={done} onChange={onToggle} />
      <span className="task__title">{title}</span>
      <span className={"task__prio task__prio--" + priority}>{priority}</span>
    </li>
  );
}

export default TaskCard;
