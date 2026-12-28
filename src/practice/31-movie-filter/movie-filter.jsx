import {
  Link,
  Routes,
  Route,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router";
import styles from "./movie-filter.module.css";

const movies = [
  { id: "1", title: "야간 추격전", genre: "action" },
  { id: "2", title: "우리 집 고양이", genre: "comedy" },
  { id: "3", title: "마지막 작전", genre: "action" },
];

function List() {
  const [params, setParams] = useSearchParams();
  const genre = params.get("genre");
  const visible = genre
    ? movies.filter((movie) => movie.genre === genre)
    : movies;

  const filterClass = (value) =>
    `${styles.filterBtn} ${genre === value ? styles.filterBtnActive : ""}`;

  return (
    <div className={styles.listPage}>
      <nav className={styles.filterNav}>
        <button
          type="button"
          className={filterClass(null)}
          onClick={() => setParams({})}
        >
          전체
        </button>
        <button
          type="button"
          className={filterClass("action")}
          onClick={() => setParams({ genre: "action" })}
        >
          액션
        </button>
        <button
          type="button"
          className={filterClass("comedy")}
          onClick={() => setParams({ genre: "comedy" })}
        >
          코미디
        </button>
      </nav>

      <div className={styles.movieList}>
        {visible.map((movie) => (
          <Link
            key={movie.id}
            to={"movies/" + movie.id}
            className={styles.movieLink}
          >
            {movie.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((item) => item.id === id);

  function back() {
    navigate(-1);
  }

  return (
    <section className={styles.detail}>
      <p className={styles.title}>{movie ? movie.title : "없는 영화입니다."}</p>
      <button type="button" className={styles.backBtn} onClick={back}>
        뒤로
      </button>
    </section>
  );
}

export default function MovieFilter() {
  return (
    <Routes>
      <Route path="/" element={<List />} />
      <Route path="/movies/:id" element={<Detail />} />
    </Routes>
  );
}
