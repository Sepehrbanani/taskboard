// src/App.jsx
function App() {
  return (
    <main className="board">
      <h1 className="board__title">TaskBoard</h1>

      <ul className="task-list">
        <li className="task">
          <input type="checkbox" />
          <span className="task__title">Kaffee kaufen</span>
        </li>
        <li className="task">
          <input type="checkbox" />
          <span className="task__title">Abgabe vorbereiten</span>
        </li>

        <li className="task">
          <input type="checkbox" />
          <span className="task__title">Rechnung zahlen</span>
        </li>
      </ul>
    </main>
  );
}

export default App;
