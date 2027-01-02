import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import sunsetImg from "../../assets/26-portal-modal/sunset.jpg";
import styles from "./portal-modal.module.css";

export default function PortalModal() {
  // 사진 유무
  const [photo, setPhoto] = useState("노을 사진");
  // 모달 표시
  const [open, setOpen] = useState(false);
  // 토스트 표시
  const [toast, setToast] = useState("");

  // 토스트를 2.5초 동안 표시
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // 사진 삭제 함수
  function removePhoto() {
    setOpen(false);
    setPhoto("");
    setToast("사진을 삭제했습니다.");
  }

  // 모달 요소
  const modal = (
    <div className={styles.shade}>
      <section
        role="dialog"
        aria-label="삭제 확인"
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        <p>노을 사진을 삭제할까요?</p>
        <button autoFocus onClick={() => setOpen(false)}>
          취소
        </button>
        <button onClick={removePhoto}>삭제 확인</button>
      </section>
    </div>
  );

  // 토스트 요소
  const notice = (
    <aside role="status" className={styles.toast}>
      {toast}
      <button
        onClick={() => {
          setPhoto("노을 사진");
          setToast("");
        }}
      >
        실행 취소
      </button>
    </aside>
  );

  return (
    <>
      <article className={styles.clip}>
        {photo ? (
          <>
            <img src={sunsetImg} alt={photo} className={styles.img} />
            <button onClick={() => setOpen(true)}>삭제</button>
          </>
        ) : (
          "사진 없음"
        )}
        {/* open이 true면 modal을 body의 자식요소로 표시 */}
        {open && createPortal(modal, document.body)}
        {/* toast가 true면 notice를 body의 자식 요소로 표시 */}
        {toast && createPortal(notice, document.body)}
      </article>
    </>
  );
}
