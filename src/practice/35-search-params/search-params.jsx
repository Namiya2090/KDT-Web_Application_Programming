import { Routes, Route, useLocation, useSearchParams } from "react-router";
import { songs } from "./data/songs.js";
import { SearchForm } from "./components/search-form.jsx";
import { SongCard } from "./components/song-card.jsx";
import { Detail } from "./components/detail.jsx";
import styles from "./search-params.module.css";

function Search() {
  const [params, setParams] = useSearchParams(); // 쿼리에 따라 화면 갱신
  const location = useLocation(); // 현재 주소창의 위치 정보
  const q = params.get("q") || ""; // 쿼리 중 키가 q인 값
  const sorted = params.get("sort") === "title"; // 정렬 기준이 제목순인가
  const rows = songs.filter((song) => song.title.includes(q)); // songs 항목 중 title 속성 값에 q가 포함된 항목
  if (sorted) rows.sort((a, b) => a.title.localeCompare(b.title)); // 곡 항목들을 제목 오름차순으로 정렬

  // 검색 시 쿼리를 수정 후 1페이지로 이동
  function search(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setParams({
      q: data.get("q"),
      sort: data.get("sort") || "id",
      page: "1",
    });
  }

  // 페이지별 사이즈
  const size = 3;
  const totalPages = Math.max(1, Math.ceil(rows.length / size));
  const page = Math.min(
    Math.max(1, Number(params.get("page") || 1)),
    totalPages,
  );
  const start = (page - 1) * size;
  const pageSongs = rows.slice(start, start + size);

  // 현재 주소창의 쿼리를 복사해 page만 변경
  function moveTo(page) {
    const next = new URLSearchParams(params);
    next.set("page", String(page));
    setParams(next);
  }

  return (
    <main className={styles.main}>
      {/* 검색창 */}
      <SearchForm key={location.key} q={q} sorted={sorted} submit={search} />
      {/* 쿼리 초기화 */}
      <button
        type="button"
        className={styles.resetButton}
        onClick={() => setParams({})}
      >
        조건 지우기
      </button>
      {/* 곡 목록 */}
      {pageSongs.length > 0 ? (
        pageSongs.map((song) => <SongCard key={song.id} song={song} />)
      ) : (
        <p className={styles.empty}>결과 없음</p>
      )}
      {/* 이전 및 다음 버튼 */}
      <nav className={styles.nav}>
        <button
          type="button"
          className={styles.navButton}
          disabled={page <= 1}
          onClick={() => moveTo(page - 1)}
        >
          이전
        </button>
        <span className={styles.pageInfo}>
          {page} / {totalPages}
        </span>
        <button
          type="button"
          className={styles.navButton}
          disabled={page >= totalPages}
          onClick={() => moveTo(page + 1)}
        >
          다음
        </button>
      </nav>
    </main>
  );
}

export default function SearchParams() {
  return (
    <Routes>
      <Route path="/" element={<Search />} />
      <Route path="/songs/:songId" element={<Detail />} />
      <Route
        path="*"
        element={<p className={styles.empty}>등록되지 않은 주소입니다.</p>}
      />
    </Routes>
  );
}
