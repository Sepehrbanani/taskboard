const FILTER = [
  { wert: "alle", text: "Alle" },
  { wert: "offen", text: "Offen" },
  { wert: "erledigt", text: "Erledigt" },
];
function TaskFilter({ aktiv, onWechsel }) {
  return (
    <div className="filter">
      {FILTER.map((eintrag) => (
        <button
          key={eintrag.wert}
          type="button"
          className={
            eintrag.wert === aktiv
              ? "filter__button filter__button--aktiv"
              : "filter__button"
          }
          onClick={() => onWechsel(eintrag.wert)}
        >
          {eintrag.text}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;
