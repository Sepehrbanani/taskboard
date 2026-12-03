function TaskCard({ title }) {
  // Debuging...
  // console.log(title);
  return (
    <li className="task">
      <input type="checkbox" />
      <span className="task__title">{title}</span>
    </li>
  );
}

export default TaskCard;
