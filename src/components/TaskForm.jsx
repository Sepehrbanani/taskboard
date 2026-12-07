import { useState } from "react";

function TaskForm({ onAdd }) {
  const [titel, setTitel] = useState("");
  const [fehler, setFehler] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (titel.trim().length < 3) {
      setFehler("Bitte mindestens drei Zeichen eingeben.");
      return;
    }

    onAdd(titel.trim());
    setTitel("");
    setFehler("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="titel">Aufgabe</label>
      <input
        id="titel"
        className="task-form__input"
        type="text"
        value={titel}
        onChange={(event) => {
          setTitel(event.target.value);
          setFehler("");
        }}
        placeholder="Was ist zu tun?"
      />

      <button
        className="task-form__button"
        type="submit"
        disabled={titel.trim() === ""}
      >
        Hinzufügen
      </button>
      {fehler && <p className="task-form__fehler">{fehler}</p>}
    </form>
  );
}

export default TaskForm;
