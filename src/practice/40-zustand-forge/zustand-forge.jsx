import styles from "./zustand-forge.module.css";
import Bag from "./components/bag.jsx";
import Workshop from "./components/workshop.jsx";

export default function ZustandForge() {
  return (
    <main className={styles.forge}>
      <h2 className={styles.title}>철검 대장간</h2>
      <Bag />
      <Workshop />
    </main>
  );
}
