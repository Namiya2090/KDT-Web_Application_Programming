import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { API_URL } from "../utils/constants";
import styles from "../styles/product.module.css";

// onBuy: 선택한 상품 객체를 받아 잔액 확인 후 가방(bag)에 추가하는 핸들러
export default function Product({ onBuy }) {
  const { id } = useParams(); // 현재 URL(/product/:id)에서 상품 id 추출
  const [product, setProduct] = useState(null); // 조회된 상품 상세 데이터({ id, emoji, name, effect, warning, price } 등)
  const [status, setStatus] = useState("loading"); // 요청 진행 상태 ("loading" | "ready" | "error")

  // id가 바뀔 때마다 해당 상품의 상세 정보를 API에서 다시 불러옴
  useEffect(() => {
    async function loadDetail() {
      try {
        // 상품 단건 상세 조회 요청
        const response = await fetch(`${API_URL}/products/${id}`);
        // HTTP 2xx가 아니면 catch 블록으로 넘겨 에러 상태로 전환
        if (!response.ok) throw new Error("상품 요청 실패");

        // JSON 응답 파싱 후 데이터·준비 상태 반영
        const data = await response.json();
        setProduct(data);
        setStatus("ready");
      } catch {
        // 네트워크 오류, 404, JSON 파싱 실패 등 예외 발생 시 에러 상태 처리
        setStatus("error");
      }
    }
    loadDetail();
  }, [id]);

  // 로딩 중 안내 화면
  if (status === "loading") {
    return (
      <section className={styles.section}>상품을 불러오는 중입니다.</section>
    );
  }
  // 실패 시 안내 화면
  if (status === "error") {
    return (
      <section className={styles.section}>상품을 불러오지 못했습니다.</section>
    );
  }

  // 정상 조회 완료(status === "ready") 시 상품 상세 렌더링
  return (
    <section className={styles.section}>
      {/* WeirdMart 베이스 경로로 돌아가는 뒤로가기 링크 */}
      <Link className={styles["back-link"]} to="/34-weird-mart">
        ← 상품 목록으로
      </Link>

      {/* 상품 상세 정보 카드 영역 */}
      <div className={styles["product-detail"]}>
        {/* 대표 이모지 아이콘 */}
        <div className={styles["product-icon"]}>{product.emoji}</div>
        {/* 상품명 */}
        <h2>{product.name}</h2>
        {/* 상품 효과 설명 */}
        <p className={styles.description}>{product.effect}</p>
        {/* 부작용 경고 문구 */}
        <div className={styles.warning}>⚠️ 부작용: {product.warning}</div>
        {/* 천 단위 콤마를 적용한 상품 가격 */}
        <h3 className={styles.price}>{product.price.toLocaleString()}원</h3>
        {/* 클릭 시 현재 로드된 product를 부모 구매 핸들러로 전달 */}
        <button className={styles.buy} onClick={() => onBuy(product)}>
          구매하기
        </button>
      </div>
    </section>
  );
}
