import { Link } from "react-router";
import styles from "../stage-detail.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      {/* 홈 화면으로 돌아가기 */}
      <Link className={styles.brand} to="/42-state-detail">
        공연 마당
      </Link>
      <span className={styles.memberBadge}>비회원</span>
    </header>
  );
}
