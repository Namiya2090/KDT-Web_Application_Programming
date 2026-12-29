import { Link, NavLink, Outlet } from "react-router";
import styles from "../styles/layout.module.css";

// 기본 경로
const baseAddress = "/34-weird-mart";

// money: 부모(WeirdMart)에서 계산한 현재 잔액(원)
export default function Layout({ money }) {
  return (
    <div className={styles.container}>
      {/* 브랜드 로고 및 잔액 표시 영역 */}
      <header className={styles.header}>
        {/* 첫 화면으로 이동 */}
        <Link to={baseAddress} className={styles.logo}>
          WEIRD MART
        </Link>

        {/* 잔액을 표시 */}
        <div className={styles.wallet}>💰 {money.toLocaleString()}원</div>
      </header>

      <nav className={styles.menu}>
        {/* 첫 화면으로 이동 */}
        <NavLink
          to={baseAddress}
          end
          // 활성 상태일때 styles.active 적용
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          상품 목록
        </NavLink>
        {/* 장바구니로 이동 */}
        <NavLink
          to={baseAddress + "/cart"}
          // 활성 상태일때 styles.active 적용
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          🎒가방
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
