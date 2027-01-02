import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";

import styles from "./App.module.css";

// 실습 컴포넌트들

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
import Router from "./practice/29-router/router.jsx";
import DynamicRouter from "./practice/30-dynamic-router/dynamic-router.jsx";
import MovieFilter from "./practice/31-movie-filter/movie-filter.jsx";
import SearchShow from "./practice/32-search-show/search-show.jsx";
import NestedRoutes from "./practice/33-nested-routes/nested-routes.jsx";
import WeirdMart from "./practice/34-weird-mart/weird-mart.jsx";
import SearchParams from "./practice/35-search-params/search-params.jsx";
import SearchStation from "./practice/36-search-station/search-station.jsx";
import BuyTicket from "./practice/37-buy-ticket/buy-ticket.jsx";
import CharacterJob from "./practice/38-character-job/character-job.jsx";
import ZustandCounter from "./practice/39-zustand-counter/zustand-counter.jsx";
import ZustandForge from "./practice/40-zustand-forge/zustand-forge.jsx";
import RecipeList from "./practice/41-recipe-list/recipe-list.jsx";
import StageDetail from "./practice/42-stage-detail/stage-detail.jsx";

// 실습 라우트 설정 배열
// - path: 라우트 매칭용 경로
// - name: 목록 화면에 표시할 라벨
// - element: 해당 경로에 렌더링할 JSX 엘리먼트(인스턴스)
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
    path: "/29-router/*",
    name: "29. Router",
    element: <Router />,
  },
  {
    path: "/30-dynamic-router/*",
    name: "30. DynamicRouter",
    element: <DynamicRouter />,
  },
  {
    path: "/31-movie-filter/*",
    name: "31. MovieFilter",
    element: <MovieFilter />,
  },
  {
    path: "/32-search-show",
    name: "32. SearchShow",
    element: <SearchShow />,
  },
  {
    path: "/33-nested-routes/*",
    name: "33. NestedRoutes",
    element: <NestedRoutes />,
  },
  {
    path: "/34-weird-mart/*",
    name: "34. WeirdMart",
    element: <WeirdMart />,
  },
  {
    path: "/35-search-params/*",
    name: "35. SearchParams",
    element: <SearchParams />,
  },
  {
    path: "/36-search-station",
    name: "36. SearchStation",
    element: <SearchStation />,
  },
  {
    path: "/37-buy-ticket",
    name: "37. BuyTicket",
    element: <BuyTicket />,
  },
  {
    path: "/38-character-job",
    name: "38. CharacterJob",
    element: <CharacterJob />,
  },
  {
    path: "/39-zustand-counter",
    name: "39. ZustandCounter",
    element: <ZustandCounter />,
  },
  {
    path: "/40-zustand-forge",
    name: "40. ZustandForge",
    element: <ZustandForge />,
  },
  {
    path: "/41-recipe-list/*",
    name: "41. RecipeList",
    element: <RecipeList />,
  },
  {
    path: "/42-state-detail/*",
    name: "42. StageDetail",
    element: <StageDetail />,
  },
];

// 메인 실습 목록 화면
function Home() {
  return (
    <div className={styles.container}>
      {/* 페이지 제목 */}
      <h1 className={styles.title}>React 실습 목록</h1>

      {/* 실습 항목 리스트 */}
      <ul className={styles.list}>
        {practiceRoutes.map((route) => {
          // <NavLink>의 to 속성에는 와일드카드("/*")가 들어갈 수 없으므로 제거
          const to = route.path.replace("/*", "");

          return (
            // React 리스트 렌더링 시 각 항목을 구분하기 위한 고유 key
            <li key={route.path}>
              {/* 클릭 시 새로고침 없이 클라이언트 라우팅으로 해당 실습 페이지 이동 */}
              <NavLink to={to} className={styles.itemLink}>
                {route.name}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// 앱 최상위 컴포넌트
export default function App() {
  return (
    <BrowserRouter>
      {/* 모든 페이지 상단에 고정 표시되는 공통 내비게이션 바 */}
      <nav className={styles.nav}>
        {/* 활성 상태 표시가 필요 없는 단순 홈 이동 링크이므로 <Link> 사용 */}
        <Link to="/" className={styles.homeLink}>
          🏠 목록으로 돌아가기
        </Link>
      </nav>

      {/* 현재 브라우저 URL과 일치하는 첫 번째 <Route>를 찾아 렌더링 */}
      <Routes>
        {/* 루트 경로: 실습 목록 화면 */}
        <Route path="/" element={<Home />} />

        {/* practiceRoutes 배열을 순회하며 각 실습의 <Route>를 동적으로 생성 */}
        {practiceRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}

        {/* 위 라우트 중 아무것도 매칭되지 않을 때 보여줄 폴백(404) 화면 */}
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
