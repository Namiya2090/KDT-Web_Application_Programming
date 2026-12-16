import { useState } from "react";
import dayjs from "dayjs";
import PostAuthor from "./PostAuthor.jsx";
import PostSource from "./PostSource.jsx";

// 객체 구조 분해 할당으로 전달된 props 받기
export default function Post({ name = "익명", source }) {
  const [liked, setLiked] = useState(false);

  function handleLike() {
    setLiked(!liked);
  }

  return (
    <article>
      <h1 className="posts-likes__post-title">우리반 게시물</h1>
      <PostAuthor name={name} />
      <p>게시일 {dayjs("2026-12-10").format("YYYY.MM.DD")}</p>
      <PostSource source={source} />
      <button type="button" onClick={handleLike}>
        {liked ? "좋아요 취소" : "좋아요"}
      </button>
      <p>좋아요 {10 + Number(liked)}개</p>
    </article>
  );
}
