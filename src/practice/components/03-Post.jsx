import { useState } from "react";
import dayjs from "dayjs";
import PostAuthor from "./03-PostAuthor.jsx";
import PostSource from "./03-PostSource.jsx";

// 객체 구조 분해 할당으로 전달된 props 받기
export default function Post({ name = "익명", source }) {
  const [liked, setLiked] = useState(false);

  function handleLike() {
    setLiked(!liked);
  }

  return (
    <section className="posts-and-likes__post">
      <h1 className="posts-and-likes__post-title">우리반 게시물</h1>
      <PostAuthor name={name} />
      <p>게시일 {dayjs("2026-12-10").format("YYYY.MM.DD")}</p>
      <PostSource source={source} />
      <button type="button" onClick={handleLike}>
        {liked ? "좋아요 취소" : "좋아요"}
      </button>
      <p className="posts-and-likes__like-count">
        좋아요 {10 + Number(liked)}개
      </p>
    </section>
  );
}
