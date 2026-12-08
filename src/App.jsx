// src/App.jsx
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskStats from "./components/TaskStats";
import TaskFilter from "./components/TaskFilter";
import { rangVon } from "./prioritaeten";
import { useState, useEffect } from "react";
import { useGespeichert } from "./lib/useGespeichert";
const startTasks = [
  { id: "1", title: "Kaffee kaufen", done: false, priority: "niedrig" },
  { id: "2", title: "Abgabe vorbereiten", done: true, priority: "hoch" },
  { id: "3", title: "Rechnung zahlen", done: false, priority: "normal" },
];

function App() {
  const [tasks, setTasks] = useGespeichert("taskboard", startTasks);
  useEffect(() => {
    localStorage.setItem("taskboard", JSON.stringify(tasks));
  }, [tasks]);
  const [filter, setFilter] = useState("alle");
  const sichtbar = tasks
    .filter((task) => {
      if (filter === "offen") return !task.done;
      if (filter === "erledigt") return task.done;
      return true;
    })
    .toSorted((a, b) => rangVon(b.priority) - rangVon(a.priority));
  function handleToggle(id) {
    setTasks((vorher) =>
      vorher.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }
  function handleAdd(titel, priority) {
    const neu = {
      id: crypto.randomUUID(),
      title: titel,
      done: false,
      priority: priority,
    };

    setTasks((vorher) => [...vorher, neu]);
  }
  return (
    <main className="board">
      <h1 className="board__title">TaskBoard</h1>
      <TaskStats tasks={tasks} />
      <TaskForm onAdd={handleAdd} />
      <TaskFilter aktiv={filter} onWechsel={setFilter} />
      <TaskList tasks={sichtbar} onToggle={handleToggle} />
    </main>
  );
}

export default App;
