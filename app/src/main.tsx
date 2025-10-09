import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Auth0Provider } from "@auth0/auth0-react";
import { BrowserRouter as Router } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <Auth0Provider
    // TODO: 認証に必要な情報を直書きしないような方法
    domain={import.meta.env.VITE_AUTH_DOMAIN}
    clientId={import.meta.env.VITE_AUTH_CLIENT_ID}
    authorizationParams={{ redirectUri: window.location.origin }}
  >
    <Router>
      <StrictMode>
        <App />
      </StrictMode>
    </Router>
  </Auth0Provider>
);
