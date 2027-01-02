import { Link, useSearchParams } from "react-router";
import shows from "../data/show";
import Search from "./search";
import ConcertList from "./concert-list";
import styles from "../stage-detail.module.css";

export default function Home() {
  const [params, setParams] = useSearchParams(); // 현재 URL의 검색 조건
  const query = params.get("q") ?? ""; // 현재 URL의 검색 조건 중 검색어

  // 제목이나 공연 도시에 검색어가 포함되어 있는 요소
  const rows = shows.filter(
    (show) => show.title.includes(query) || show.city.includes(query),
  );

  return (
    <main className={styles.main}>
      <Search
        key={query}
        query={query}
        // 반환된 검색어가 있으면 현재 URL의 검색 조건 중 검색어를 반환된 검색어로 변경
        onSearch={(word) => setParams(word ? { q: word } : {})}
      />
      <ConcertList rows={rows} />
      <footer className={styles.footer}>
        <Link
          className={styles.backLink}
          to={"events/99" + (query ? "?q=" + encodeURIComponent(query) : "")}
        >
          없는 번호 99 확인
        </Link>
      </footer>
    </main>
  );
}
