// src/App.jsx
import TaskCard from "./components/TaskCard";
import { useState } from "react";
import TaskForm from "./components/TaskForm";
const startTasks = [
  { id: 1, title: "Kaffee kaufen", done: false },
  { id: 2, title: "Abgabe vorbereiten", done: true },
  { id: 3, title: "Rechnung zahlen", done: false },
  { id: 4, title: "Zahnarzttermin ausmachen", done: true },
];

function App() {
  const [tasks, setTasks] = useState(startTasks);
  const offen = tasks.filter((task) => !task.done).length;
  function handleToggle(id) {
    setTasks((vorher) =>
      vorher.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }
  function handleAdd(titel) {
    const neu = {
      id: crypto.randomUUID(),
      title: titel,
      done: false,
    };

    setTasks((vorher) => [...vorher, neu]);
  }
  return (
    <main className="board">
      <h1 className="board__title">TaskBoard</h1>
      <p className="board__count">
        {offen} von {tasks.length} offen
      </p>
      <TaskForm onAdd={handleAdd} />
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            done={task.done}
            onToggle={() => handleToggle(task.id)}
          />
        ))}
      </ul>
    </main>
  );
}

export default App;
