import { useState, useEffect } from "react";

export default function useDebounce(value, delay) {
  // 처음에는 입력값을 그대로 저장합니다.
  const [saved, setSaved] = useState(value);

  useEffect(() => {
    // 입력이 바뀔 때마다 새로 예약합니다.
    const id = setTimeout(() => {
      setSaved(value);
    }, delay);
    // 다음 예약 전에 이전 타이머를 취소합니다.
    return () => clearTimeout(id);
  }, [value, delay]);

  // 기다리는 동안에는 이전 검색어를 돌려줍니다.
  return saved;
}
