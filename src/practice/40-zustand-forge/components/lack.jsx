import useForge from "../stores/useForge";
import styles from "../zustand-forge.module.css";

export default function Lack() {
  const ore = useForge((s) => s.ore);
  const lack = useForge((s) => s.lack);

  return (
    <button className={styles.lack} disabled={ore >= 2} onClick={lack}>
      부족한만큼 채굴
    </button>
  );
}
