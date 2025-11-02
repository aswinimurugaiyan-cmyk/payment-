import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
<script type="module" src="/src/main.js"></script>

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
