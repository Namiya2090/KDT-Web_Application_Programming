import { useContext } from "react";
import Job from "../contexts/job.js";
import styles from "../character-job.module.css";

export default function Gear() {
  const { job } = useContext(Job);

  return (
    <p className={styles.gear}>
      <small className={styles.gearLabel}>장비실</small>
      추천 무기 {job === "전사" ? "검" : "지팡이"}
    </p>
  );
}
