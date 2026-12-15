import ClickCounter from "./practice/01-click-counter.jsx";
import LightSwitch from "./practice/02-light-switch-app.jsx";
import PostLike from "./practice/03-posts-and-likes.jsx";

// 실습 페이지 키워드 목록
const practiceKeyword = ["none", "click", "light", "like"];
const currentPage = practiceKeyword[3];

export default function App() {
  // 키워드에 맞는 페이지를 반환
  return (
    <main>
      {currentPage === "click" && <ClickCounter />}
      {currentPage === "light" && <LightSwitch />}
      {currentPage === "like" && <PostLike />}
    </main>
  );
}
