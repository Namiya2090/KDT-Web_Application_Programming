import { useState } from "react";
import styles from "./object-state.module.css";

// 기본값
const saved = { nickname: "김토끼", dark: false };

export default function ObjectState() {
  // 첫 draft 상태를 saved로 지정
  const [draft, setDraft] = useState(saved);

  // 입력 요소 수정
  function edit(event) {
    // 입력 요소의 속성들을 한 번에 가져오기
    const { name, type, checked, value } = event.target;
    // 변경된 체크박스 or 텍스트 입력 요소의 값
    const next = type === "checkbox" ? checked : value;
    // 기존 속성값을 복사하고 name 변수 안에 들어있는 속성 값을 next 값으로 변경
    setDraft((old) => ({ ...old, [name]: next }));
  }

  return (
    <section
      className={styles.profile}
      data-theme={draft.dark ? "dark" : "light"}
    >
      <header>
        <h2>마이페이지</h2>
        <span>{draft.dark ? "다크 모드" : "라이트 모드"}</span>
      </header>
      <p>{draft.nickname || "닉네임 없음"}</p>
      <div>
        <label htmlFor="nickname">닉네임</label>
        <input
          name="nickname"
          value={draft.nickname ?? ""}
          onChange={edit}
          id="nickname"
        />
      </div>
      <div>
        <input
          type="checkbox"
          name="dark"
          checked={draft.dark ?? false}
          onChange={edit}
          id="dark-mode"
        />
        <label htmlFor="dark-mode">다크 모드</label>
      </div>
      <button onClick={() => setDraft(saved)}>편집 취소</button>
    </section>
  );
}
