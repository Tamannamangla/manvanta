import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

// Remove the loading screen once the first frame of the app has painted.
requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById("boot")?.remove()));
