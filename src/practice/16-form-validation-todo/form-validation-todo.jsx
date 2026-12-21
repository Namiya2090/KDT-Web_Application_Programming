import { useState, useRef, useId } from "react";
import styles from "./form-validation-todo.module.css";

// 닉네임 유효성 검사
function validate(value) {
  if (!value.trim()) return "닉네임을 입력해주세요.";
  if (value.trim().length > 12) return "12자 이내로 입력하세요.";
  return;
}

export default function FormValidationTodo() {
  // 입력 요소 라벨, 안내 문구를 연결할 ID
  const fieldId = useId();
  const hintId = useId();

  // 입력 요소 참조
  const field = useRef(null);

  // 제어 입력
  const [text, setText] = useState("");

  // 입력요소에 한 번이라도 포커싱이 들어갔는지
  const [touched, setTouched] = useState(false);

  // 입력한 닉네임을 제출 중인지
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 상태 메시지
  const [message, setMessage] = useState("");

  // touched가 true라면 유효성 검사 실시
  const error = touched ? validate(text) : "";

  // 결과 렌더링
  function showResult() {
    // 중복 닉네임 처리
    if (text.trim() === "라임") setMessage("이미 사용 중인 닉네임입니다.");
    else {
      // 중복 닉네임 없으면 정상 안내 메시지 출력, 입력창 비우기, touched 초기화
      setMessage(`가입한 닉네임 ${text.trim()}`);
      setText("");
      setTouched(false);
    }
    // 모든 작업이 끝났으면 제출이 끝났음으로 설정
    setIsSubmitting(false);
  }

  // 제출
  async function submit(event) {
    // 기본 이벤트 제거
    event.preventDefault();

    // 제출 중이면 종료
    if (isSubmitting) return;

    // touched를 true로
    setTouched(true);

    // 안내 메시지 출력
    setMessage("");

    // 입력값이 유효하지 않으면 입력창으로 포커싱
    if (validate(text)) return field.current?.focus();

    // 제출 중으로 설정
    setIsSubmitting(true);

    // 1.6초 동안 대기
    await new Promise((done) => setTimeout(done, 1600));

    // 결과 렌더링
    showResult();
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      <div>
        <label htmlFor={fieldId}>닉네임</label>{" "}
        <input
          type="text"
          id={fieldId}
          ref={field}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setMessage("");
          }}
          onBlur={() => setTouched(true)}
          aria-invalid={Boolean(error)}
          aria-describedby={hintId}
        />
      </div>
      {/* error가 false면 뒤의 문구 출력 */}
      <p id={hintId}>{error || "닉네임을 12자 이내로 작성하세요"}</p>
      <button disabled={isSubmitting} className={styles.btn}>
        {isSubmitting ? "가입 중" : "가입"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
