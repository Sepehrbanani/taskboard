// src/App.jsx
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskStats from "./components/TaskStats";
import TaskFilter from "./components/TaskFilter";
import { rangVon } from "./prioritaeten";
import {
  tasksLaden,
  taskErstellen,
  taskAktualisieren,
  taskLoeschen,
} from "./api/tasks";
import { useEffect, useState } from "react";
function App() {
  const [tasks, setTasks] = useState([]);
  const [fehler, setFehler] = useState(null);
  const [laedt, setLaedt] = useState(true);
  const [filter, setFilter] = useState("alle");
  const sichtbar = tasks
    .filter((task) => {
      if (filter === "offen") return !task.done;
      if (filter === "erledigt") return task.done;
      return true;
    })
    .toSorted((a, b) => rangVon(b.priority) - rangVon(a.priority));
  async function handleToggle(id) {
    const task = tasks.find((t) => t.id === id);

    if (!task) return;

    try {
      const aktualisiert = await taskAktualisieren(id, {
        done: !task.done,
      });

      setTasks((vorher) => vorher.map((t) => (t.id === id ? aktualisiert : t)));
    } catch (problem) {
      setFehler(problem.message);
    }
  }
  async function handleDelete(id) {
    try {
      await taskLoeschen(id);

      setTasks((vorher) => vorher.filter((task) => task.id !== id));
    } catch (problem) {
      setFehler(problem.message);
    }
  }
  async function handleAdd(titel, priority) {
    const neu = {
      title: titel,
      done: false,
      priority: priority,
    };

    try {
      const gespeichert = await taskErstellen(neu);
      setTasks((vorher) => [...vorher, gespeichert]);
    } catch (problem) {
      setFehler(problem.message);
    }
  }
  useEffect(() => {
    tasksLaden()
      .then((daten) => setTasks(daten))
      .catch((problem) => setFehler(problem.message))
      .finally(() => setLaedt(false));
  }, []);
  return (
    <>
      {laedt && <p role="status">Aufgaben werden geladen...</p>}
      {fehler && (
        <p role="alert" style={{ color: "red" }}>
          Fehler beim Laden: {fehler}
        </p>
      )}
      {!laedt && !fehler && <TaskStats tasks={tasks} />}
      {!laedt && !fehler && (
        <>
          <TaskForm onAdd={handleAdd} />
          <TaskFilter aktiv={filter} onWechsel={setFilter} />
        </>
      )}
      {!laedt && !fehler && (
        <TaskList
          tasks={sichtbar}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}

export default App;
