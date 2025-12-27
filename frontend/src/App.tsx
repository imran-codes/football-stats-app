import { useState } from "react";
import HeaderNav from "./components/HeaderNav";
import "./App.css";
import Home from "./pages/Home";
import TeamsPage from "./pages/Teams";
import MatchesPage from "./pages/Matches";

type Page = "home" | "teams" | "matches";

const NAV_ITEMS: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "teams", label: "Teams" },
  { id: "matches", label: "Matches" },
];

function App() {
  const [activePage, setActivePage] = useState<Page>("home");

  const pageContent = (() => {
    switch (activePage) {
      case "teams":
        return <TeamsPage />;
      case "matches":
        return <MatchesPage />;
      default:
        return <Home />;
    }
  })();

  return (
    <div className="app-shell">
      <HeaderNav
        items={NAV_ITEMS}
        activeItem={activePage}
        onChange={setActivePage}
      />
      <main className="page-content">{pageContent}</main>
    </div>
  );
}

export default App;
