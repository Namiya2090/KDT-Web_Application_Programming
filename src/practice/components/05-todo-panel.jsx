export default function TodoPanel({ title, children }) {
  return (
    <section>
      <h2 className="component-todo__panel-title">{title}</h2>
      {/* 컴포넌트 요소의 자식 요소 */}
      {children}
    </section>
  );
}
