import ClickCounter from "./practice/01-click-counter/click-counter.jsx";
import LightSwitch from "./practice/02-light-switch-app/light-switch-app.jsx";
import PostLike from "./practice/03-posts-likes/posts-likes.jsx";
import TodoRenderFiltering from "./practice/04-todo-render-filtering/todo-render-filtering.jsx";
import ComponentTodo from "./practice/05-component-todo/component-todo.jsx";
import LiftingStateTodo from "./practice/06-lifting-state-todo/lifting-state-todo.jsx";
import ConditionalRenderingTodo from "./practice/07-conditional-rendering-todo/conditional-rendering-todo.jsx";
import CssModulesTodo from "./practice/08-css-modules-todo/css-modules-todo.jsx";
import RenderCommitTodo from "./practice/09-render-commit-todo/render-commit-todo.jsx";
import KeyTodo from "./practice/10-key-todo/key-todo.jsx";
import FormSubmitMemo from "./practice/11-form-submit-memo/form-submit-memo.jsx";

// 실습 페이지 키워드 목록
const practiceKeyword = [
  "none",
  "clickCounter",
  "lightSwitch",
  "postLike",
  "todoRenderFiltering",
  "componentTodo",
  "liftingStateTodo",
  "conditionalRenderingTodo",
  "cssModulesTodo",
  "renderCommitTodo",
  "keyTodo",
  "formSubmitMemo",
];
const currentPage = practiceKeyword[11];

export default function App() {
  // 키워드에 맞는 페이지를 반환
  return (
    <>
      {currentPage === "clickCounter" && <ClickCounter />}
      {currentPage === "lightSwitch" && <LightSwitch />}
      {currentPage === "postLike" && <PostLike />}
      {currentPage === "todoRenderFiltering" && <TodoRenderFiltering />}
      {currentPage === "componentTodo" && <ComponentTodo />}
      {currentPage === "liftingStateTodo" && <LiftingStateTodo />}
      {currentPage === "conditionalRenderingTodo" && (
        <ConditionalRenderingTodo />
      )}
      {currentPage === "cssModulesTodo" && <CssModulesTodo />}
      {currentPage === "renderCommitTodo" && <RenderCommitTodo />}
      {currentPage === "keyTodo" && <KeyTodo />}
      {currentPage === "formSubmitMemo" && <FormSubmitMemo />}
    </>
  );
}
