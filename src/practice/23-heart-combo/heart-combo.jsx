import { useEffect, useState } from "react";
import styles from "./heart-combo.module.css";

// 콤보 연결 제한 시간
const COMBO_TIME = 1000;
// 최소 콤보 연결 제한 시간
const MIN_COMBO_TIME = 200;

export default function HeartCombo() {
  // 최대 콤보
  const [best, setBest] = useState(0);

  // 콤보 횟수
  const [combo, setCombo] = useState(0);

  // 시간 설정
  const [time, setTime] = useState(0);

  // 콤보 연결 제한 시간
  const [comboTime, setComboTime] = useState(COMBO_TIME);

  // 클릭 시
  function handleClick() {
    // 콤보 증가
    const nextCombo = combo + 1;

    // 증가한 콤보가 최고 콤보보다 높으면 최고 콤보 업데이트
    if (nextCombo > best) {
      setBest(nextCombo);
    }

    // 일정 횟수만큼 클릭 시 콤보 연결 제한 시간 감소
    const nextComboTime =
      nextCombo % 10 === 0
        ? Math.max(comboTime - 50, MIN_COMBO_TIME)
        : comboTime;

    // 콤보 연결 제한 시간 설정
    setComboTime(nextComboTime);

    // 콤보 업데이트
    setCombo(nextCombo);

    // 콤보 연결 제한 시간 설정
    setTime(nextComboTime);
  }

  useEffect(() => {
    // 콤보 연결 제한 시간 초과 시 콤보를 0으로
    // 콤보 연결 제한 시간 초과 시 제한 시간 초기화
    if (time <= 0) {
      setCombo(0);
      setComboTime(COMBO_TIME);
      return;
    }

    // 10ms마다 10씩 줄어듦
    const timer = setTimeout(() => {
      setTime((prev) => (prev - 10 < 0 ? 0 : prev - 10));
    }, 10);

    // 타이머 아이디 초기화
    return () => {
      clearTimeout(timer);
    };
  }, [time]);

  return (
    <section className={styles["game-container"]}>
      <div className={styles["game-card"]}>
        <h2 className={styles["game-title"]}>Heart Combo</h2>

        <div className={styles["combo-box"]}>
          <div className={styles["combo-score"]} key={combo}>
            <span className={styles["combo-icon"]}>🔥</span>
            <span>{combo}</span>
          </div>
          <div className={styles["combo-label"]}>Combo</div>
        </div>

        <p className={styles.timer}>남은 시간 : {(time / 1000).toFixed(2)}초</p>

        <div className={styles["best-combo"]}>
          Best Combo: <span>❤️‍🔥 {best}</span>
          <progress
            className={styles["time-bar"]}
            value={time}
            max={comboTime}
          />
        </div>

        <button
          className={styles["heart-button"]}
          type="button"
          onClick={handleClick}
        >
          ❤️ Click!
        </button>

        <p className={styles["game-guide"]}>
          {comboTime / 1000}초 안에 다시 눌러주세요!
        </p>
      </div>
    </section>
  );
}
