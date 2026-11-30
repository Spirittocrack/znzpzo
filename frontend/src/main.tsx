// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { startEarlyOverviewFetch } from "./earlyOverview";
import { overviewScopeFor, overviewUrl } from "./dataScope";
import { readCurrentRoute } from "./routes";
import App from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./styles.css";

startEarlyOverviewFetch(overviewUrl(overviewScopeFor(readCurrentRoute().workspace)));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
