import { useState } from "react";
import styles from "./form-submit-memo.module.css";

export default function FormSubmitMemo() {
  const [receipt, setReceipt] = useState("제출 전");
  const [current, setCurrent] = useState("제출 전");
  const changed = receipt !== "제출 전" && current !== receipt;

  // form 요소에 변화가 일어날 시 실행
  function handleChange(event) {
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(data);
    // values를 문자열로 변환해 current 값으로 설정
    setCurrent(JSON.stringify(values));
  }

  // form 요소에 제출이 일어날 시 실행
  function handleSubmit(event) {
    // 기본 이벤트 제거
    event.preventDefault();
    // 이벤트가 연결된 요소의 제출 데이터를 키, 값 쌍으로 생성
    const data = new FormData(event.currentTarget);
    // data의 키, 값 쌍을 JS 객체로 변환
    const values = Object.fromEntries(data);
    // values를 문자열로 변환
    const text = JSON.stringify(values);

    setReceipt(text);
    setCurrent(text);
  }
  return (
    // 입력 값에 변화가 생기면 handleChange 제출 시에 handleSubmit 함수 호출
    <form
      onSubmit={handleSubmit}
      onChange={handleChange}
      className={styles.form}
    >
      <p>
        <label>
          {/* name 속성이 없으면 FormData 객체에 잡히지 않아 입력해도 제출되지 않음 */}
          메모 <input name="memo" defaultValue="연장 신청" />
        </label>
      </p>
      <p>
        <label>
          <input type="checkbox" name="urgent" value="yes" />
          중요
        </label>
      </p>
      <div>
        <button type="submit">확인</button>{" "}
        <button type="button" onClick={() => setReceipt("제출 전")}>
          결과 지우기
        </button>{" "}
        {/* 변경 사항이 있으면 문자열을 출력 */}
        <span role="status">{changed && "수정 후 미제출"}</span>
      </div>
      <p>{receipt}</p>
    </form>
  );
}
