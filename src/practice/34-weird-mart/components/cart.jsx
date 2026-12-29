import styles from "../styles/cart.module.css";

// cart: 부모(WeirdMart)에서 전달받은 구매 상품 배열({ id, emoji, name, price })
// onReset: 가방을 비우고 잔액을 초기화하는 핸들러 함수
export default function Cart({ cart, onReset }) {
  return (
    <section className={styles.section}>
      <h2>내 가방</h2>

      {/* 담긴 상품 총 개수 안내 문구 */}
      <p className={styles.description}>
        총 {cart.length}개의 상품을 담았습니다.
      </p>

      {/* 상품 유무에 따른 조건부 렌더링 */}
      {cart.length === 0 ? (
        // 담긴 상품이 없을 때 표시하는 빈 상태 안내
        <div className={styles.empty}>아직 담은 상품이 없습니다.</div>
      ) : (
        // 담긴 상품 배열을 순회하며 각 항목 렌더링
        cart.map((item) => (
          // 리스트 재조정·식별을 위한 고유 key로 상품 id 사용
          <div className={styles["cart-item"]} key={item.id}>
            <span className={styles["product-icon"]}>{item.emoji}</span>
            <h3>{item.name}</h3>
            <div className={styles.price}>{item.price.toLocaleString()}원</div>
          </div>
        ))
      )}
      {/* 가방 초기화 버튼 */}
      <button className={styles.reset} onClick={onReset}>
        처음부터 다시 담기
      </button>
    </section>
  );
}
