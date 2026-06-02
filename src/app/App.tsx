import { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import AIHubPage from "./pages/AIHubPage";

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  if (currentPath === "/aihub") {
    return <AIHubPage />;
  }

  return <HomePage />;
}
