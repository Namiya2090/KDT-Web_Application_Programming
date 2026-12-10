import { useState } from "react";
import ClickCounter from "./click-counter";
import LightSwitch from "./light-switch-app";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("click");

  return (
    <>
      <header className="header">
        <h1 className="header__title">SWITCHING PAGE</h1>
        <nav className="navigation">
          <button onClick={() => setCurrentPage("click")}>
            Go to click counter
          </button>
          <button onClick={() => setCurrentPage("light")}>
            Go to light switch app
          </button>
        </nav>
      </header>

      <main>
        {currentPage === "click" && <ClickCounter />}
        {currentPage === "light" && <LightSwitch />}
      </main>
    </>
  );
}

export default App;
