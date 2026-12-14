import { useState } from "react";
import dayjs from "dayjs";
import "./03-posts-and-likes.css";

export default function PostsLike() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="posts-and-likes">
      <h1 className="posts-and-likes__title">우리반 게시물</h1>
      <p>게시일 {dayjs("2026-12-10").format("YYYY.MM.DD")}</p>
      <button type="button" onClick={() => setLiked((v) => !v)}>
        {liked ? "좋아요 취소" : "좋아요"}
      </button>
      <p className="posts-and-likes__count">좋아요 {10 + Number(liked)}개</p>
    </div>
  );
}
