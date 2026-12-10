import TaskCard from "./TaskCard";
function TaskList({ tasks, onToggle, onDelete, onSave, leerText }) {
  if (tasks.length === 0) {
    return (
      <p className="task-list__leer">
        {leerText || "Noch keine Aufgaben. Leg gleich eine an."}
      </p>
    );
  }
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          done={task.done}
          priority={task.priority}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
          onSave={(neuerTitel) => onSave(task.id, neuerTitel)}
        />
      ))}
    </ul>
  );
}
export default TaskList;
