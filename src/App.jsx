import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";
import styles from "./App.module.css";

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
import ControlledInputGreeting from "./practice/12-controlled-input-greeting/controlled-input-greeting.jsx";
import SearchPreview from "./practice/13-search-preview/search-preview.jsx";
import Useref from "./practice/14-useref/useref.jsx";
import Timer from "./practice/15-timer/timer.jsx";
import FormValidationTodo from "./practice/16-form-validation-todo/form-validation-todo.jsx";
import StateQueueCounter from "./practice/17-state-queue-counter/state-queue-counter.jsx";
import ObjectState from "./practice/18-object-state/object-state.jsx";
import ArrayAddDelete from "./practice/19-array-add-delete/array-add-delete.jsx";
import ArrayUpdate from "./practice/20-array-update/array-update.jsx";
import DerivedState from "./practice/21-derived-state/derived-state.jsx";
import UseEffect from "./practice/22-useeffect/useeffect.jsx";
import HeartCombo from "./practice/23-heart-combo/heart-combo.jsx";
import EffectDeps from "./practice/24-effect-deps/effect-deps.jsx";
import EffectCleanupSearch from "./practice/25-effect-cleanup-search/effect-cleanup-search.jsx";
import PortalModal from "./practice/26-portal-modal/portal-modal.jsx";
import MyEmojiPet from "./practice/27-my-emoji-pet/my-emoji-pet.jsx";
import LocalStorage from "./practice/28-local-storage/local-storage.jsx";
import EscapeRoomRouter from "./practice/29-escape-room/router.jsx";

const practiceRoutes = [
  {
    path: "/01-click-counter",
    name: "01. ClickCounter",
    element: <ClickCounter />,
  },
  {
    path: "/02-light-switch",
    name: "02. LightSwitch",
    element: <LightSwitch />,
  },
  { path: "/03-post-like", name: "03. PostLike", element: <PostLike /> },
  {
    path: "/04-todo-render-filtering",
    name: "04. TodoRenderFiltering",
    element: <TodoRenderFiltering />,
  },
  {
    path: "/05-component-todo",
    name: "05. ComponentTodo",
    element: <ComponentTodo />,
  },
  {
    path: "/06-lifting-state-todo",
    name: "06. LiftingStateTodo",
    element: <LiftingStateTodo />,
  },
  {
    path: "/07-conditional-rendering-todo",
    name: "07. ConditionalRenderingTodo",
    element: <ConditionalRenderingTodo />,
  },
  {
    path: "/08-css-modules-todo",
    name: "08. CssModulesTodo",
    element: <CssModulesTodo />,
  },
  {
    path: "/09-render-commit-todo",
    name: "09. RenderCommitTodo",
    element: <RenderCommitTodo />,
  },
  { path: "/10-key-todo", name: "10. KeyTodo", element: <KeyTodo /> },
  {
    path: "/11-form-submit-memo",
    name: "11. FormSubmitMemo",
    element: <FormSubmitMemo />,
  },
  {
    path: "/12-controlled-input-greeting",
    name: "12. ControlledInputGreeting",
    element: <ControlledInputGreeting />,
  },
  {
    path: "/13-search-preview",
    name: "13. SearchPreview",
    element: <SearchPreview />,
  },
  { path: "/14-useref", name: "14. Useref", element: <Useref /> },
  { path: "/15-timer", name: "15. Timer", element: <Timer /> },
  {
    path: "/16-form-validation-todo",
    name: "16. FormValidationTodo",
    element: <FormValidationTodo />,
  },
  {
    path: "/17-state-queue-counter",
    name: "17. StateQueueCounter",
    element: <StateQueueCounter />,
  },
  {
    path: "/18-object-state",
    name: "18. ObjectState",
    element: <ObjectState />,
  },
  {
    path: "/19-array-add-delete",
    name: "19. ArrayAddDelete",
    element: <ArrayAddDelete />,
  },
  {
    path: "/20-array-update",
    name: "20. ArrayUpdate",
    element: <ArrayUpdate />,
  },
  {
    path: "/21-derived-state",
    name: "21. DerivedState",
    element: <DerivedState />,
  },
  { path: "/22-useeffect", name: "22. UseEffect", element: <UseEffect /> },
  { path: "/23-heart-combo", name: "23. HeartCombo", element: <HeartCombo /> },
  { path: "/24-effect-deps", name: "24. EffectDeps", element: <EffectDeps /> },
  {
    path: "/25-effect-cleanup-search",
    name: "25. EffectCleanupSearch",
    element: <EffectCleanupSearch />,
  },
  {
    path: "/26-portal-modal",
    name: "26. PortalModal",
    element: <PortalModal />,
  },
  { path: "/27-my-emoji-pet", name: "27. MyEmojiPet", element: <MyEmojiPet /> },
  {
    path: "/28-local-storage",
    name: "28. LocalStorage",
    element: <LocalStorage />,
  },
  {
    path: "/29-escape-room/*",
    name: "29. EscapeRoom",
    element: <EscapeRoomRouter />,
  },
];

function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>React 실습 목록</h1>
      <ul className={styles.list}>
        {practiceRoutes.map((route) => {
          const to = route.path.replace("/*", "");
          return (
            <li key={route.path}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.itemLink} ${styles.active}`
                    : styles.itemLink
                }
              >
                {route.name}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className={styles.nav}>
        <Link to="/" className={styles.homeLink}>
          🏠 목록으로 돌아가기
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        {practiceRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
        <Route
          path="*"
          element={
            <div className={styles.notFound}>페이지를 찾을 수 없습니다.</div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
