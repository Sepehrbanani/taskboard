import TaskCard from "./TaskCard";

function TaskList({ tasks, onToggle }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          done={task.done}
          onToggle={() => onToggle(task.id)}
        />
      ))}
    </ul>
  );
}

export default TaskList;
