export default function PostAuthor() {
  const postAuthor = "유진";
  const postAuthorTip = "이 글의 작성자";

  return <p title={postAuthorTip}>작성자: {postAuthor}</p>;
}
