// All config comes from .env (CRA exposes REACT_APP_* at build time)
export const API_BASE =
  process.env.REACT_APP_API_URL || "http://localhost:3000";
export const FRONTEND_BASE =
  process.env.REACT_APP_FRONTEND_BASE || "http://localhost:3001";

export const AUTH0_DOMAIN = process.env.REACT_APP_AUTH0_DOMAIN;
export const AUTH0_CLIENT_ID = process.env.REACT_APP_AUTH0_CLIENT_ID;
export const AUTH0_AUDIENCE = process.env.REACT_APP_AUTH0_AUDIENCE;
export const AUTH0_CALLBACK_PATH =
  process.env.REACT_APP_AUTH0_CALLBACK_PATH || "/verify-email";

// Non-secret app constants
export const AUTH_SCOPE = "openid profile email";
export const RESERVED_SLUGS = [
  "dashboard",
  "help",
  "company",
  "api",
  "onboarding",
  "verify-email",
  "login",
  "logout",
];
