import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import App from "./App";
import './assets/stylesheet/qrNomiScrollReveal.css';
import './assets/stylesheet/qrNomiDesktop.css';
import './assets/stylesheet/qrNomiResponsive.css';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
