import { useContext } from "react";
import Gear from "./gear.jsx";
import Job from "../contexts/job.js";
import styles from "../character-job.module.css";

export default function Profile() {
  const { job } = useContext(Job); // 제공된 값을 사용
  return (
    <>
      <div
        className={`${styles.profile} ${
          job === "전사" ? styles.profileWarrior : styles.profileWizard
        }`}
      >
        <small className={styles.profileLabel}>프로필</small>
        <strong className={styles.profileJob}>{job}</strong>
      </div>
      <Gear />
    </>
  );
}
