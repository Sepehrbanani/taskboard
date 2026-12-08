import { PRIORITAETEN } from "../prioritaeten";
import { useRef, useState } from "react";

function TaskForm({ onAdd }) {
  const [titel, setTitel] = useState("");
  const [priority, setPriority] = useState("normal");
  const [fehler, setFehler] = useState("");
  const eingabe = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();

    if (titel.trim().length < 3) {
      setFehler("Bitte mindestens drei Zeichen eingeben.");
      return;
    }

    onAdd(titel.trim(), priority);
    setTitel("");
    eingabe.current.focus();
    setPriority("normal");
    setFehler("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="titel">Aufgabe</label>
      <input
        ref={eingabe}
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
      <label htmlFor="priority">Priorität</label>

      <select
        id="priority"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
      >
        {PRIORITAETEN.map((p) => (
          <option key={p.wert} value={p.wert}>
            {p.text}
          </option>
        ))}
      </select>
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
