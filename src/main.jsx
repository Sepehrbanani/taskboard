import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Task1 from "./TaskBoard.jsx";
import Task2 from "./TaskBoard.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    sss
    <Task1 />
    <Task2 />
  </StrictMode>,
);
