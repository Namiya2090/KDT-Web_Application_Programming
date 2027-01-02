import shows from "../data/show";
import venues from "../data/venues";

const readConcert = async (id, attempt = 0) => {
  // 실제 API 통신을 흉내 내기 위해 600ms 동안 대기
  await new Promise((done) => setTimeout(done, 600));
  // 재시도(retry) 로직 검증용: 3번 공연의 첫 요청만 의도적으로 실패시킴
  if (id === 3 && attempt === 0) {
    throw new Error("일시적인 연결 실패");
  }
  // id가 문자열로 넘어올 수 있으므로 Number(id)로 변환해 일치하는 공연 검색
  const show = shows.find((item) => item.id === Number(id));
  // 일치하는 공연이 없으면 undefined 반환
  if (!show) return undefined;
  // 공연 기본 정보와 해당 공연 ID 기준 공연장 정보를 병합
  return { ...show, ...venues[show.id] };
};

export default readConcert;
