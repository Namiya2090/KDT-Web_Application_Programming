import { useRef, useState } from "react";
import styles from "./useref.module.css";

export default function Useref() {
  // 저장된 이름
  const [name, setName] = useState("유진");
  // 저장할 이름
  const [draft, setDraft] = useState("유진");
  // 안내 메시지
  const [notice, setNotice] = useState("");
  // 저장 전 이름
  const previousName = useRef("");

  // 저장할 이름
  const nextName = draft.trim();
  // 저장할 이름이 빈 문자열이 아니고 저장된 이름과 다르다면 저장 가능
  const canSave = nextName !== "" && nextName !== name;

  function save(event) {
    // 기본 이벤트 제거
    event.preventDefault();
    // 이름을 저장할 수 없으면 종료
    if (!canSave) return;

    // 새 이름으로 바꾸기 전 현재 이름을 보관
    previousName.current = name;
    // 안내 메시지 설정
    setNotice(`저장 전 이름 ${previousName.current}`);
    // 입력한 이름으로 저장
    setName(nextName);
    setDraft(nextName);
  }

  function undo() {
    // 저장된 이름과 편집 중인 이름을 함께 복구
    setName(previousName.current);
    setDraft(previousName.current);
    // 안내 메시지 초기화
    setNotice("");
  }

  return (
    <form onSubmit={save} className={styles.form}>
      <p>
        저장된 이름: <strong>{name}</strong>
      </p>
      <label>
        새 이름{" "}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      </label>
      <div className={styles.btnBox}>
        <button type="submit" disabled={!canSave}>
          저장
        </button>
        <button type="button" onClick={undo} disabled={!notice}>
          이전 이름으로 되돌리기
        </button>
      </div>
      <p role="status">{notice || "되돌릴 이름이 없습니다."}</p>
    </form>
  );
}
