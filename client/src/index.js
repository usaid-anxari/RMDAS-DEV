import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { Auth0Provider } from "@auth0/auth0-react";
import { Provider } from "react-redux";
import store from "./store/StoreProvider";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Auth0Provider
      domain="dev-f4hv6z3wcfrvgzcy.us.auth0.com"
      clientId="6Idwz3WAeiDML0uu8aaWwGRbXML3MQ3C"
      authorizationParams={{
        redirect_uri: `${window.location.origin}/verify-email`,
        audience: "https://myapp.api",
        scope: "openid profile email",
      }}
      onRedirectCallback={(appState) => {
        // Handle invitation flow redirects
        const targetUrl = appState?.returnTo || window.location.pathname;
        
        // If redirecting to an invitation, store it for after profile check
        if (targetUrl.includes('/dashboard/invite/')) {
          sessionStorage.setItem('returnTo', targetUrl);
          // Redirect to home to trigger profile check
          window.history.replaceState({}, document.title, '/');
        } else {
          window.history.replaceState({}, document.title, targetUrl);
        }
      }}>
      <Provider store={store}>
        <App />
      </Provider>
    </Auth0Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
