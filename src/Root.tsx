import React from "react";
import App from "./App";

// Shared by the client entry (main.tsx) and the build-time prerender
// (entry-server.tsx) so both render the exact same tree.
const Root = () => (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default Root;
