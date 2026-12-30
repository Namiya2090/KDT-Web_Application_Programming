import { useState } from "react";

export default function useToggle(initial = false) {
  // initial을 생략하면 닫힌 상태로 시작합니다.
  const [isOpen, setIsOpen] = useState(initial);
​
  // !prev는 이전 값과 반대인 값을 만듭니다.
  const toggle = () => setIsOpen(prev => !prev);
  
  // open은 항상 열고 close는 항상 닫습니다.
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
​
  // 열림 상태와 세 함수를 묶어 돌려줍니다.
  return { isOpen, toggle, open, close };
}
