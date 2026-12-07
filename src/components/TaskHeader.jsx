function TaskHeader({ offen, gesamt }) {
  return (
    <>
      <h1 className="board__title">TaskBoard</h1>
      <p className="board__count">
        {offen} von {gesamt} offen
      </p>
    </>
  );
}

export default TaskHeader;
