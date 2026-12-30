import SearchDropdown from "./components/serach-dropdown.jsx";
import styles from "./search-station.module.css";

export default function SearchStation() {
  return (
    <main className={styles.main}>
      <h2 className={styles.title}>기차역 검색</h2>
      <div className={styles.route}>
        <SearchDropdown label="출발역" />
        <SearchDropdown label="도착역" />
      </div>
    </main>
  );
}
