import { useState, useEffect, useId } from "react";
import styles from "./my-emoji-pet.module.css";

// localStorage에 저장할 상태별 키 모음
const MY_EMOJI_PET_LS_KEYS = {
  name: "my_emoji_pet_name",
  pet: "my_emoji_pet_pet",
  hat: "my_emoji_pet_hat",
  color: "my_emoji_pet_color",
};

// 랜덤 뽑기 목록 추가
const PETS = ["🦊", "🦁", "🐯", "🐷", "🐸", "🐼", "🐨", "🦄"];
const HATS = ["🎀", "👑", "🎩", "🎓", "🧢", "👒", "🪖", "🎃"];

// 배열에서 무작위 요소 하나를 반환하는 헬퍼 함수
function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function MyEmojiPet() {
  // label과 input을 연결하기 위한 고유 ID 생성
  const nameId = useId();

  // 초기값은 localStorage에서 불러오고, 없으면 기본값 사용 (지연 초기화)
  const [name, setName] = useState(
    () => localStorage.getItem(MY_EMOJI_PET_LS_KEYS.name) ?? "여우",
  );

  const [pet, setPet] = useState(
    () => localStorage.getItem(MY_EMOJI_PET_LS_KEYS.pet) ?? "🦊",
  );

  const [hat, setHat] = useState(
    () => localStorage.getItem(MY_EMOJI_PET_LS_KEYS.hat) ?? "🎩",
  );

  const [color, setColor] = useState(
    () => localStorage.getItem(MY_EMOJI_PET_LS_KEYS.color) ?? "#b1ff90",
  );

  // 랜덤 뽑기 상태 추가 (룰렛 애니메이션 진행 여부)
  const [isPetRolling, setIsPetRolling] = useState(false);
  const [isHatRolling, setIsHatRolling] = useState(false);

  // 펫 이름 변경 시 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(MY_EMOJI_PET_LS_KEYS.name, name);
  }, [name]);

  // 롤링 중이 아닐 때만 최종 선택된 캐릭터를 localStorage에 저장
  useEffect(() => {
    if (isPetRolling) return;

    localStorage.setItem(MY_EMOJI_PET_LS_KEYS.pet, pet);
  }, [pet, isPetRolling]);

  // 롤링 중이 아닐 때만 최종 선택된 머리 장식을 localStorage에 저장
  useEffect(() => {
    if (isHatRolling) return;

    localStorage.setItem(MY_EMOJI_PET_LS_KEYS.hat, hat);
  }, [hat, isHatRolling]);

  // 배경색 변경 시 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(MY_EMOJI_PET_LS_KEYS.color, color);
  }, [color]);

  // 캐릭터 랜덤 뽑기: 100ms마다 후보 변경, 2초 뒤 종료
  useEffect(() => {
    if (!isPetRolling) return;

    const interval = setInterval(() => {
      setPet(getRandom(PETS));
    }, 100);

    const timeout = setTimeout(() => {
      setIsPetRolling(false);
    }, 2000);

    // 언마운트 또는 재실행 시 타이머 정리(메모리 누수/중복 실행 방지)
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isPetRolling]);

  // 머리 장식 랜덤 뽑기: 100ms마다 후보 변경, 2초 뒤 종료
  useEffect(() => {
    if (!isHatRolling) return;

    const interval = setInterval(() => {
      setHat(getRandom(HATS));
    }, 100);

    const timeout = setTimeout(() => {
      setIsHatRolling(false);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isHatRolling]);

  return (
    <section className={styles.container}>
      <div className={styles["pet-studio"]}>
        <h2>My Emoji Pet</h2>

        {/* 선택된 배경색과 머리 장식/캐릭터를 렌더링하는 미리보기 영역 */}
        <div className={styles["pet-room"]} style={{ backgroundColor: color }}>
          <div className={styles.character}>
            <div className={styles.hat}>{hat}</div>
            <div className={styles.pet}>{pet}</div>
          </div>
        </div>

        {/* 현재 펫 이름 표시 */}
        <h3>{name}</h3>

        {/* 커스터마이징 컨트롤 영역 */}
        <div className={styles.options}>
          {/* 이름 입력 */}
          <div className={styles.option}>
            <label htmlFor={nameId}>이름</label>

            <input
              id={nameId}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력해 주세요"
            />
          </div>

          {/* 캐릭터 선택 및 랜덤 뽑기 */}
          <div className={styles.option}>
            <label>캐릭터</label>

            <div className={styles.buttons}>
              <button disabled={isPetRolling} onClick={() => setPet("🦊")}>
                🦊
              </button>
              <button disabled={isPetRolling} onClick={() => setPet("🦁")}>
                🦁
              </button>
              <button disabled={isPetRolling} onClick={() => setPet("🐯")}>
                🐯
              </button>
              <button disabled={isPetRolling} onClick={() => setPet("🐷")}>
                🐷
              </button>

              {/* 뽑기 진행 중에는 🎰, 대기 중에는 🎲 표시 */}
              <button
                className={styles.random}
                disabled={isPetRolling}
                onClick={() => setIsPetRolling(true)}
              >
                {isPetRolling ? "🎰" : "🎲"}
              </button>
            </div>
          </div>

          {/* 머리 장식 선택 및 랜덤 뽑기 */}
          <div className={styles.option}>
            <label>머리 장식</label>

            <div className={styles.buttons}>
              <button disabled={isHatRolling} onClick={() => setHat("🎀")}>
                🎀
              </button>
              <button disabled={isHatRolling} onClick={() => setHat("👑")}>
                👑
              </button>
              <button disabled={isHatRolling} onClick={() => setHat("🎩")}>
                🎩
              </button>
              <button disabled={isHatRolling} onClick={() => setHat("🎓")}>
                🎓
              </button>

              <button
                className={styles.random}
                disabled={isHatRolling}
                onClick={() => setIsHatRolling(true)}
              >
                {isHatRolling ? "🎰" : "🎲"}
              </button>
            </div>
          </div>

          {/* 배경색 선택 */}
          <div className={styles.option}>
            <label>배경색</label>

            <div className={styles.buttons}>
              <button onClick={() => setColor("#cb94ff")}>💜</button>
              <button onClick={() => setColor("#ffcdcd")}>❤️</button>
              <button onClick={() => setColor("#ffdba2")}>🧡</button>
              <button onClick={() => setColor("#fff58b")}>💛</button>
              <button onClick={() => setColor("#b1ff90")}>💚</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
