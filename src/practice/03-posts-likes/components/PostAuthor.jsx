// props를 전달받아 요소를 반환
export default function PostAuthor(props) {
  const postAuthorTip = "이 글의 작성자";
  return <p title={postAuthorTip}>작성자: {props.name}</p>;
}
