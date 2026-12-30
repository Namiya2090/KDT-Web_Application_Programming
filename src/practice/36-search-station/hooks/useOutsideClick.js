import { useEffect } from "react";
export default function useOutsideClick(ref, onOutside) {
  useEffect(() => {
    function check(event) {
      const box = ref.current;
      // 영역이 있고 그 밖을 눌렀을 때만 닫습니다.
      if (box && !box.contains(event.target)) {
        onOutside();
      }
    }
    // 등록할 때와 해제할 때 같은 check를 씁니다.
    document.addEventListener("click", check);
    return () => {
      document.removeEventListener("click", check);
    };
  }, [ref, onOutside]);
}
