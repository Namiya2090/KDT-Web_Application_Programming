export default function PostAuthor(props) {
  const postAuthorTip = "이 글의 작성자";
  return <p title={postAuthorTip}>작성자: {props.name}</p>;
}
