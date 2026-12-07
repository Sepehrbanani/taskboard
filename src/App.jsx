// src/App.jsx
import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskStats from "./components/TaskStats";
const startTasks = [
  { id: "1", title: "Kaffee kaufen", done: false },
  { id: "2", title: "Abgabe vorbereiten", done: true },
  { id: "3", title: "Rechnung zahlen", done: false },
];

function App() {
  const [tasks, setTasks] = useState(startTasks);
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
      <TaskStats tasks={tasks} />
      <TaskForm onAdd={handleAdd} />
      <TaskList tasks={tasks} onToggle={handleToggle} />
    </main>
  );
}

export default App;
