export default function TodoPanel({ title, children }) {
  return (
    <article>
      <h2 className="component-todo__title">{title}</h2>
      {/* 컴포넌트 요소의 자식 요소 */}
      {children}
    </article>
  );
}
