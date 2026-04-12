import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { HashRouter } from "react-router-dom";
import StudentProvider from "./context/StudentContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <HashRouter>
    <StudentProvider>
      <App />
    </StudentProvider>
  </HashRouter>
);