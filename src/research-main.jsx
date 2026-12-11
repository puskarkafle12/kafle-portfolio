import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/index.css";
import Research from "./Research.jsx";
import ResearchNetwork from "./components/shell/ResearchNetwork.jsx";

createRoot(document.getElementById("research-network-root")).render(
  <StrictMode>
    <ResearchNetwork />
  </StrictMode>,
);

createRoot(document.getElementById("research-projects-root")).render(
  <StrictMode>
    <Research expanded />
  </StrictMode>,
);
