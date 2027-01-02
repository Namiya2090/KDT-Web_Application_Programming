import useForge from "../stores/useForge";
import styles from "../zustand-forge.module.css";

export default function Bag() {
  const ore = useForge((s) => s.ore); // 스토어에서 철광석 개수 가져오기
  const swords = useForge((s) => s.swords); // 스토어에서 철검 개수 가져오기
  return (
    <section className={styles.bag} aria-live="polite">
      <p key={ore} className={styles.bagSummary}>
        가방 / 철광석 {ore}개 / 철검 {swords}개
      </p>
      <p className={styles.bagHint}>
        {ore < 2 ? "재료 부족" : "철검 제작 가능"}
      </p>
      <p>부족한 철광석 {ore < 2 ? 2 - ore : 0}개</p>
    </section>
  );
}
