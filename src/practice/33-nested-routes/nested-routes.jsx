import {
  Routes,
  Route,
  Link,
  Outlet,
  useParams,
  useLocation,
  useNavigate,
} from "react-router";
import styles from "./nested-routes.module.css";

// 상품 데이터
const shoes = [
  { id: 1, title: "코랄 러너" },
  { id: 2, title: "민트 스텝" },
  { id: 3, title: "레몬 킥" },
  { id: 4, title: "블루 웨이브" },
  { id: 5, title: "라일락 핏" },
  { id: 6, title: "샌드 워크" },
];

export default function NestedRoutes() {
  return (
    <>
      <Address />
      <Screen />
    </>
  );
}

// ------------------------------

// 현재 주소 표시
function Address() {
  const { pathname, search } = useLocation();
  const go = useNavigate();
  return (
    <header className={styles.address}>
      <code>
        {pathname}
        {search}
      </code>{" "}
      <button onClick={() => go(-1)}>뒤로</button>
    </header>
  );
}

// ------------------------------

function Layout() {
  return (
    <section className={styles.container}>
      <h3 className={styles.title}>STEP 06</h3>
      <Link className={styles.layoutLink} to="shoes">
        목록
      </Link>
      <Link className={styles.layoutLink} to="saved">
        저장 목록
      </Link>
      {/*
        element 속성 값으로 <Layout />을 가진 Route의
        자식 Route 중 path 속성 값이 현재 URL 값이랑 일치하는
        Route의 element 속성 값인 컴포넌트가 들어옴
      */}
      <Outlet />
    </section>
  );
}

function Screen() {
  return (
    <Routes>
      {/* URL: / */}
      <Route path="/" element={<Layout />}>
        {/* 처음 접속 시 신발 목록을 보여줌, URL: / */}
        <Route index element={<ShoeList />} />
        {/* URL: /shoes */}
        <Route path="shoes">
          {/* 목록 클릭 시 신발 목록을 보여줌, URL: /shoes */}
          <Route index element={<ShoeList />} />
          {/* URL: /shoes/:shoeId (예: /shoes/1) */}
          <Route path=":shoeId" element={<Detail />} />
        </Route>
        <Route
          path="saved"
          element={<p className={styles.detail}>저장 상품 없음</p>}
        ></Route>
      </Route>
    </Routes>
  );
}

// 신발 목록 컴포넌트
function ShoeList() {
  return (
    <nav className={styles.shoeList}>
      {shoes.map((b) => (
        <Link
          className={styles.shoeLink}
          key={b.id}
          to={`/33-nested-routes/shoes/${b.id}`}
        >
          {b.title}
        </Link>
      ))}
    </nav>
  );
}

// 신발 상세 컴포넌트
function Detail() {
  const { shoeId } = useParams();
  return (
    <p className={styles.detail} data-id={shoeId}>
      {shoes.find((b) => String(b.id) === shoeId)?.title || "없는 상품"}
    </p>
  );
}
