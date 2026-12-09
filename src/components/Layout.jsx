import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <main className="board">
      <h1 className="board__title">TaskBoard</h1>

      <nav className="board__nav">
        <NavLink to="/" end className="board__link">
          Startseite
        </NavLink>

        <NavLink to="/info" className="board__link">
          Info
        </NavLink>
      </nav>

      <Outlet />
    </main>
  );
}
