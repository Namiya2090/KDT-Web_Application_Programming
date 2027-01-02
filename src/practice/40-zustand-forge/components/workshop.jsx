import useForge from "../stores/useForge";
import styles from "../zustand-forge.module.css";

export default function Workshop() {
  // 스토어에서 철광석 개수, mine 함수, craft함수 가져오기
  const ore = useForge((state) => state.ore);
  const mine = useForge((state) => state.mine);
  const craft = useForge((state) => state.craft);
  return (
    <section className={styles.actions}>
      <button type="button" onClick={mine} className={styles.mineBtn}>
        <span className={styles.iconMine} aria-hidden="true" />
        채굴
      </button>
      <button
        type="button"
        onClick={craft}
        disabled={ore < 2}
        className={styles.craftBtn}
      >
        <span className={styles.iconCraft} aria-hidden="true" />
        철검 제작
      </button>
      <p className={styles.status}>대장간 / 철광석 {ore}개</p>
    </section>
  );
}
