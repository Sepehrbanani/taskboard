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
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
function App() {
  const [filter, setFilter] = useState("alle");
  const [suche, setSuche] = useState("");
  const [sucheOffen, setSucheOffen] = useState(false);
  const queryClient = useQueryClient();
  const aendern = useMutation({
    mutationFn: ({ id, felder }) => taskAktualisieren(id, felder),

    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
  const loeschen = useMutation({
    mutationFn: (id) => taskLoeschen(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
  const anlegen = useMutation({
    mutationFn: (task) => taskErstellen(task),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
  const {
    data: serverTasks,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: tasksLaden,
  });
  const tasks = serverTasks ?? [];
  const fehler = isError ? error.message : null;
  const laedt = isPending;
  const sichtbar = tasks
    .filter((task) => {
      if (filter === "offen") return !task.done;
      if (filter === "erledigt") return task.done;
      return true;
    })
    .filter((task) => task.title.toLowerCase().includes(suche.toLowerCase()))
    .toSorted((a, b) => rangVon(b.priority) - rangVon(a.priority));
  function handleToggle(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    aendern.mutate({
      id,
      felder: { done: !task.done },
    });
  }
  function handleSave(id, neuerTitel) {
    aendern.mutate({
      id,
      felder: { title: neuerTitel },
    });
  }
  function handleDelete(id) {
    loeschen.mutate(id);
  }
  function handleAdd(titel, priority) {
    anlegen.mutate({
      title: titel,
      done: false,
      priority: priority,
    });
  }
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
          <TaskFilter
            aktiv={filter}
            onWechsel={setFilter}
            sucheOffen={sucheOffen}
            onSucheKlick={() => {
              setSucheOffen(!sucheOffen);
              setSuche("");
            }}
          />
          {sucheOffen && (
            <input
              type="search"
              autoFocus
              className="task__search"
              placeholder="Aufgaben suchen..."
              aria-label="Aufgaben suchen"
              value={suche}
              onChange={(e) => setSuche(e.target.value)}
            />
          )}
        </>
      )}
      {!laedt && !fehler && (
        <TaskList
          tasks={sichtbar}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onSave={handleSave}
          leerText={
            suche.trim() || filter !== "alle"
              ? "Keine passenden Aufgaben gefunden."
              : undefined
          }
        />
      )}
    </>
  );
}
export default App;
