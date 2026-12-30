import { useState } from "react";
import Job from "./contexts/job";
import Profile from "./components/profile";
import Spell from "./components/spell";
import styles from "./character-job.module.css";

export default function CharacterJob() {
  // 직업 관리
  const [job, setJob] = useState("전사");

  // 스태미나 및 마나 관리
  const [stamina, setStamina] = useState(2);
  const [mana, setMana] = useState(2);

  // 스태미나 or 마나 전달
  const energy = job === "전사" ? stamina : mana;
  const setEnergy = job === "전사" ? setStamina : setMana;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <p className={styles.headerTitle}>직업 선택</p>
        <div className={styles.jobButtons}>
          <button
            className={
              job === "전사" ? styles.jobButtonActive : styles.jobButton
            }
            onClick={() => setJob("전사")}
          >
            전사
          </button>
          <button
            className={
              job === "마법사" ? styles.jobButtonActive : styles.jobButton
            }
            onClick={() => setJob("마법사")}
          >
            마법사
          </button>
        </div>
      </header>
      {/* Provider로 자식 컴포넌트에게 값 제공 */}
      <Job.Provider value={{ job, energy, setEnergy }}>
        <div className={styles.statusBoard}>
          <Profile />
        </div>
        <Spell />
      </Job.Provider>
    </div>
  );
}
