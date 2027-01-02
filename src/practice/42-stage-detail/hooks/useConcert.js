import { useEffect, useState } from "react";
import readConcert from "../api/read-concert.js";

export default function useConcert(id) {
  const [result, setResult] = useState({ status: "loading" }); // 비동기 조회 결과를 상태 머신 형태로 보관
  const [attempt, setAttempt] = useState(0); // 의도적인 재요청을 유발하기 위한 카운터

  useEffect(() => {
    let active = true;
    // 의존성이 변할 때마다 이전 결과를 지우고 로딩 상태로 전환
    setResult({ status: "loading" });

    async function load() {
      try {
        // 현재 공연 ID와 재시도 횟수(attempt)를 넘겨 공연+공연장 상세 정보를 비동기로 조회
        const show = await readConcert(id, attempt);
        if (!active) return;
        // 반환된 상세 정보가 있다면 성공상태와 show를 반환
        if (show) setResult({ status: "success", show });
        else setResult({ status: "missing" });
      } catch {
        // 비동기 작업 중 예외가 발생했고 아직 유효한 요청이라면 에러 상태로 전환
        if (active) setResult({ status: "error" });
      }
    }
    // 비동기 로더 실행
    load();
    // 클린업: 의존성이 변경되거나 컴포넌트가 언마운트되면 이전 요청의 상태 반영을 차단
    return () => {
      active = false;
    };
  }, [id, attempt]);

  // 재요청 함수
  function retry() {
    setAttempt((value) => value + 1);
  }

  // 상태 객체({ status, show? })를 펼쳐서 반환하되, retry 핸들러를 함께 노출
  return { ...result, retry };
}
