import { useContext, useState } from "react";
import Job from "../contexts/job.js";
import styles from "../character-job.module.css";

export default function Spell() {
  const { job, energy, setEnergy } = useContext(Job);

  // 직업에 따른 명칭
  const label = job === "전사" ? "스태미나" : "마나";
  const skill = job === "전사" ? "강타" : "얼음 마법";

  // 스킬 사용 함수
  function activeSpell() {
    setEnergy(energy - 1);
  }

  // 회복 함수
  function resetSpell() {
    setEnergy(2);
  }

  return (
    <>
      <aside className={styles.spellMeter}>
        {label} {energy} / 2
        <meter className={styles.meter} value={energy} max="2" />
      </aside>
      <footer className={styles.actions}>
        <button className={styles.primaryButton} onClick={activeSpell}>
          {skill}
        </button>
        <button className={styles.secondaryButton} onClick={resetSpell}>
          {label + " 회복"}
        </button>
      </footer>
    </>
  );
}
