import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import store from "./store";
import { Auth0Provider } from "@auth0/auth0-react";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Auth0Provider
    domain="dev-psmthmah1vg60mus.us.auth0.com"
    clientId="3KtdQv4kksTbhPudAITEb7eECslzgb4Z"
    authorizationParams={{ redirect_uri: window.location.origin }}
  >
    <Provider store={store}>
      <App />
    </Provider>
  </Auth0Provider>
);