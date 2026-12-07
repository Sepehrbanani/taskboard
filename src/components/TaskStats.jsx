function TaskStats({ tasks }) {
  const offen = tasks.filter((task) => !task.done).length;

  return (
    <p className="board__count">
      {offen} von {tasks.length} offen
    </p>
  );
}

export default TaskStats;
