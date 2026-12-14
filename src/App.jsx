import { useState } from "react";
import ClickCounter from "./practice/01-click-counter.jsx";
import LightSwitch from "./practice/02-light-switch-app.jsx";
import PostsLike from "./practice/03-posts-and-likes.jsx";

const practiceKeyword = ["none", "click", "light", "like"];
const currentPage = practiceKeyword[3];

function App() {
  return (
    <main>
      {currentPage === "click" && <ClickCounter />}
      {currentPage === "light" && <LightSwitch />}
      {currentPage === "like" && <PostsLike />}
    </main>
  );
}

export default App;
