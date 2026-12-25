import { Routes, Route, NavLink, useParams } from "react-router";
import styles from "./dynamic-router.module.css";

// 시작 경로
const BASE_PATH = "/30-dynamic-router";

// 처음 보여줄 컴포넌트
function Home() {
  return <h1 className={styles.content}>홈</h1>;
}

// roomId에 따라 표시할 화면
function Rooms() {
  const { roomId } = useParams();
  if (roomId === "99")
    return <h1 className={styles.content}>없는 방입니다.</h1>;
  return <h1 className={styles.content}>{roomId}번 방입니다.</h1>;
}

export default function DynamicRouter() {
  return (
    <>
      <nav className={styles.nav}>
        <NavLink
          to={`${BASE_PATH}/rooms/1`}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          1번 방
        </NavLink>
        <NavLink
          to={`${BASE_PATH}/rooms/2`}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          2번 방
        </NavLink>
        <NavLink
          to={`${BASE_PATH}/rooms/99`}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          99번 방
        </NavLink>
      </nav>
      <Routes>
        <Route index element={<Home />}></Route>
        <Route path="rooms/:roomId" element={<Rooms />}></Route>
      </Routes>
    </>
  );
}
