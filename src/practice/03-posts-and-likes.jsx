import { useState } from "react";
import Post from "./components/03-Post.jsx";
import "./03-posts-and-likes.css";

export default function PostLike() {
  // 두 번째 글 작성자 이름 상태 지정
  const [writer, setWriter] = useState("지우");

  return (
    <section className="posts-and-likes">
      <label className="posts-and-likes__second-author">
        두 번째 글 작성자
        <select
          value={writer}
          onChange={(event) => setWriter(event.target.value)}
        >
          <option>지우</option>
          <option>민지</option>
          <option>다은</option>
        </select>
      </label>
      {/* props 전달 */}
      <Post name="철수" source="JTBC" />
      <Post name={writer} source="SBS" />
    </section>
  );
}
