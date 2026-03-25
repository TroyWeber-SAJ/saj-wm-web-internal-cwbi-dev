import React from "react";
import ReactDOM from "react-dom/client";
import { ReduxBundlerProvider } from "redux-bundler-hook";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  AuthProvider,
  createKeycloakAuthMethod,
  createCwmsLoginAuthMethod,
} from "@usace-watermanagement/groundwork-water";
import getStore from "./app-bundles";
import App from "./App.jsx";
import "./helpers";
import "./index.css";

// setup env vars
const mode = import.meta.env.MODE;
const authHost = import.meta.env.VITE_AUTH_HOST;
const authRealm = import.meta.env.VITE_AUTH_REALM;
const authClient = import.meta.env.VITE_AUTH_CLIENT;
const authCheck = import.meta.env.VITE_CDA_AUTH_CHECK;

// determine store from MODE and get the store
console.log(`Running in ${mode} mode.`);
const store = getStore();
if (mode === "development") window.store = store;

// window.auth = { isAuth: false };

// the query client
const client = new QueryClient();

// create the authentication method
let authMethod = undefined;
if (typeof authCheck !== "undefined" || authCheck === null) {
  console.log("Authentication method is Cwms Login.")
  authMethod = createCwmsLoginAuthMethod({
    authUrl: authHost,
    authCheckUrl: authCheck,
  });
} else {
  console.log("Authentication method is KeyCloak.")
  authMethod = createKeycloakAuthMethod({
    host: authHost,
    realm: authRealm,
    client: authClient,
    flow: "direct-grant",
  });
}

// the app
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ReduxBundlerProvider store={store}>
      <QueryClientProvider client={client}>
        <AuthProvider method={authMethod}>
          <App />
        </AuthProvider>
      </QueryClientProvider>
    </ReduxBundlerProvider>
  </React.StrictMode>,
);
