import { useState } from "react";
import ClickCounter from "./practice/click-counter";
import LightSwitch from "./practice/light-switch-app";

const practiceKeyword = ["none", "click", "light"];
const currentPage = practiceKeyword[2];

function App() {
  return (
    <main>
      {currentPage === "click" && <ClickCounter />}
      {currentPage === "light" && <LightSwitch />}
    </main>
  );
}

export default App;
