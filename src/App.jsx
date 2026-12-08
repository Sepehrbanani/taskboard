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
  const [filter, setFilter] = useState("alle");
  const sichtbar = tasks.filter((task) => {
    if (filter === "offen") return !task.done;
    if (filter === "erledigt") return task.done;
    return true;
  });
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
      <button
        type="button"
        className={filter === "alle" ? "filter-aktiv" : ""}
        onClick={() => setFilter("alle")}
      >
        Alle
      </button>
      <button
        type="button"
        className={filter === "offen" ? "filter-aktiv" : ""}
        onClick={() => setFilter("offen")}
      >
        Offen
      </button>
      <button
        type="button"
        className={filter === "erledigt" ? "filter-aktiv" : ""}
        onClick={() => setFilter("erledigt")}
      >
        Erledigt
      </button>
      <TaskList tasks={sichtbar} onToggle={handleToggle} />
    </main>
  );
}

export default App;
