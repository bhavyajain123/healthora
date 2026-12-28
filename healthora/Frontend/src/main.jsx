import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./app";

import "./styles/auth.css";

// Free hosting sleeps when idle; start waking it as soon as the site opens.
fetch("https://healthora.onrender.com/api/health", { mode: "no-cors" }).catch(() => {});

ReactDOM.createRoot(
    document.getElementById("root")
).render(

    <React.StrictMode>

        <BrowserRouter>

            <App />

        </BrowserRouter>

    </React.StrictMode>

);