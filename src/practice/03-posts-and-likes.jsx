import { useState } from "react";
import Post from "./components/03-Post.jsx";
import "./03-posts-and-likes.css";

export default function PostLike() {
  const [writer, setWriter] = useState("준호");

  return (
    <div className="posts-and-likes__box">
      <label>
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
      <Post name="철수" source="JTBC" />
      <Post name={writer} source="SBS" />
    </div>
  );
}
