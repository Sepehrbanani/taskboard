import TaskCard from "./components/TaskCard";

function App() {
  return (
    <main className="board">
      <h1 className="board__title">TaskBoard</h1>

      <ul className="task-list">
        <TaskCard />
        <TaskCard />
        <TaskCard />
      </ul>
    </main>
  );
}

export default App;
