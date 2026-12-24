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

// 실습 페이지 키워드 목록
const practiceKeyword = [
  "none",
  "ClickCounter",
  "LightSwitch",
  "PostLike",
  "TodoRenderFiltering",
  "ComponentTodo",
  "LiftingStateTodo",
  "ConditionalRenderingTodo",
  "CssModulesTodo",
  "RenderCommitTodo",
  "KeyTodo",
  "FormSubmitMemo",
  "ControlledInputGreeting",
  "SearchPreview",
  "Useref",
  "Timer",
  "FormValidationTodo",
  "StateQueueCounter",
  "ObjectState",
  "ArrayAddDelete",
  "ArrayUpdate",
  "DerivedState",
  "UseEffect",
  "HeartCombo",
  "EffectDeps",
  "EffectCleanupSearch",
  "PortalModal",
  "MyEmojiPet",
  "LocalStorage",
];
const currentPage = practiceKeyword[28];

export default function App() {
  // 키워드에 맞는 페이지를 반환
  return (
    <>
      {currentPage === "ClickCounter" && <ClickCounter />}
      {currentPage === "LightSwitch" && <LightSwitch />}
      {currentPage === "PostLike" && <PostLike />}
      {currentPage === "TodoRenderFiltering" && <TodoRenderFiltering />}
      {currentPage === "ComponentTodo" && <ComponentTodo />}
      {currentPage === "LiftingStateTodo" && <LiftingStateTodo />}
      {currentPage === "ConditionalRenderingTodo" && (
        <ConditionalRenderingTodo />
      )}
      {currentPage === "CssModulesTodo" && <CssModulesTodo />}
      {currentPage === "RenderCommitTodo" && <RenderCommitTodo />}
      {currentPage === "KeyTodo" && <KeyTodo />}
      {currentPage === "FormSubmitMemo" && <FormSubmitMemo />}
      {currentPage === "ControlledInputGreeting" && <ControlledInputGreeting />}
      {currentPage === "SearchPreview" && <SearchPreview />}
      {currentPage === "Useref" && <Useref />}
      {currentPage === "Timer" && <Timer />}
      {currentPage === "FormValidationTodo" && <FormValidationTodo />}
      {currentPage === "StateQueueCounter" && <StateQueueCounter />}
      {currentPage === "ObjectState" && <ObjectState />}
      {currentPage === "ArrayAddDelete" && <ArrayAddDelete />}
      {currentPage === "ArrayUpdate" && <ArrayUpdate />}
      {currentPage === "DerivedState" && <DerivedState />}
      {currentPage === "UseEffect" && <UseEffect />}
      {currentPage === "HeartCombo" && <HeartCombo />}
      {currentPage === "EffectDeps" && <EffectDeps />}
      {currentPage === "EffectCleanupSearch" && <EffectCleanupSearch />}
      {currentPage === "PortalModal" && <PortalModal />}
      {currentPage === "MyEmojiPet" && <MyEmojiPet />}
      {currentPage === "LocalStorage" && <LocalStorage />}
    </>
  );
}
