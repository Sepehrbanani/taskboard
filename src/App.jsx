import TaskCard from "./components/TaskCard";

function App() {
  return (
    <main className="board">
      <h1 className="board__title">Mein TaskBoard</h1>

      <ul className="task-list">
        <TaskCard title="Kaffee kaufen" />
        <TaskCard title="Abgabe vorbereiten" />
        <TaskCard title="Rechnung zahlen" />
      </ul>
    </main>
  );
}

export default App;
