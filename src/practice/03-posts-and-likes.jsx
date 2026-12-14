import { useState } from "react";
import dayjs from "dayjs";
import PostAuthor from "./components/03-PostAuthor.jsx";
import PostSource from "./components/03-PostSource.jsx";
import "./03-posts-and-likes.css";

export default function PostLike() {
  const [liked, setLiked] = useState(false);

  function handleLike() {
    setLiked(!liked);
  }

  return (
    <div className="posts-and-likes">
      <h1 className="posts-and-likes__title">우리반 게시물</h1>
      <PostAuthor />
      <p>게시일 {dayjs("2026-12-10").format("YYYY.MM.DD")}</p>
      <PostSource />
      <button type="button" onClick={handleLike}>
        {liked ? "좋아요 취소" : "좋아요"}
      </button>
      <p className="posts-and-likes__count">좋아요 {10 + Number(liked)}개</p>
    </div>
  );
}
