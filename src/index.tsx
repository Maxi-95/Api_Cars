import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { CarProvider } from "./CarContext";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <CarProvider>
      <App />
    </CarProvider>
  </React.StrictMode>
);
