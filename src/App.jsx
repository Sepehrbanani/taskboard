// src/App.jsx
import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskHeader from "./components/TaskHeader";
import TaskList from "./components/TaskList";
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
      <TaskHeader offen={offen} gesamt={tasks.length} />
      <TaskForm onAdd={handleAdd} />
      <TaskList tasks={tasks} onToggle={handleToggle} />
    </main>
  );
}

export default App;
