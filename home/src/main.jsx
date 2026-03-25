import React from "react";
import ReactDOM from "react-dom/client";
import { ReduxBundlerProvider } from "redux-bundler-hook";
import getStore from "./app-bundles";
import App from "./App.jsx";
import "./index.css";

// setup env vars
const mode = import.meta.env.MODE;

// determine store from MODE and get the store
console.log(`Running in ${mode} mode.`);
const store = getStore();
if (mode === "development") window.store = store;

// the app
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ReduxBundlerProvider store={store}>
      <App />
    </ReduxBundlerProvider>
  </React.StrictMode>,
);
