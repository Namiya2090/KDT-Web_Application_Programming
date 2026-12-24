import { Routes, Route, NavLink } from "react-router";
import { Home, About, NotFound } from "./components/pages";
import styles from "./router.module.css";

const BASE_PATH = "/29-escape-room";

export default function Router() {
  return (
    <>
      <nav className={styles.nav}>
        <NavLink
          to={BASE_PATH}
          end
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          홈
        </NavLink>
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
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
