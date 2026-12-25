import { Routes, Route, NavLink } from "react-router";
import { Home, About, NotFound } from "./components/pages";
import styles from "./router.module.css";

// 시작 경로
const BASE_PATH = "/29-router";

export default function Router() {
  return (
    // App.jsx에서 BrowserRouter로 감쌈
    <>
      {/* 네비게이션 메뉴 */}
      <nav className={styles.nav}>
        {/* 클릭 시 브라우저 주소를 홈 화면으로 변경 */}
        <NavLink
          to={BASE_PATH}
          // isActive의 판정 기준을 정확한 일치로 제한
          end
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          홈
        </NavLink>
        {/* 클릭 시 브라우저 주소를 소개 화면으로 변경 */}
        <NavLink
          to={`${BASE_PATH}/about`}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          소개
        </NavLink>
      </nav>

      <main className={styles.main}>
        {/* App.jsx에도 Routes가 있기 때문에 이 파일의 Route는 하위 경로로 작성 */}
        <Routes>
          {/* 브라우저 주소가 홈 화면 일때 Home 컴포넌트를 표시 */}
          <Route index element={<Home />} />
          {/* 브라우저 주소가 소개 화면 일때 About 컴포넌트를 표시 */}
          <Route path="about" element={<About />} />
          {/* 일치한 주소가 없을 때 NotFound 컴포넌트를 표시 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
