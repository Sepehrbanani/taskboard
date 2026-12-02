import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Task1 from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Task1 />
  </StrictMode>,
);
