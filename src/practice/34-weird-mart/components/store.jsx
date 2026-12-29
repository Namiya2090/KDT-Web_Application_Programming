import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { API_URL } from "../utils/constants";
import styles from "../styles/store.module.css";

// 기본 경로
const baseAddress = "/34-weird-mart";

// 한 페이지당 표시할 상품 개수
const LIMIT_NUMBER = 8;

export default function Store() {
  // URL 쿼리 스트링(?q=...&category=...&sort=...&order=...&page=...) 관리
  const [params, setParams] = useSearchParams();
  // 검색어 쿼리 (기본값: 빈 문자열)
  const q = params.get("q") || "";
  // 카테고리 쿼리 (기본값: 빈 문자열 = 전체)
  const category = params.get("category") || "";
  // 정렬 기준 필드 (기본값: "id")
  const sort = params.get("sort") || "id";
  // 정렬 방향 (기본값: "asc")
  const order = params.get("order") || "asc";
  // 현재 페이지 번호 (기본값: 1)
  const page = Number(params.get("page") || 1);

  // 서버에서 받아온 카테고리 목록 (실패 시 null로 설정해 렌더링 스킵)
  const [categories, setCategories] = useState([]);
  // 검색 입력창에 타이핑 중인 임시 값(제출 시 쿼리 q에 반영)
  const [draft, setDraft] = useState(q);
  // 상품 목록 요청 상태 ("loading" | "ready" | "error")
  const [status, setStatus] = useState("loading");
  // 현재 페이지에 표시할 상품 배열
  const [rows, setRows] = useState([]);
  // 전체 검색/필터 결과 상품 수
  const [totalCount, setTotalCount] = useState(0);

  // 카테고리 버튼 클릭 시 쿼리 갱신 및 1페이지로 이동
  function changeCategory(item) {
    setParams({ q, category: item, sort, order, page: 1 });
  }

  // 검색 폼 제출 시 페이지 새로고침을 막고 trim된 검색어로 쿼리 갱신
  // 참고: 현재 구현에서는 category를 생략해 검색 시 카테고리 필터가 초기화됨
  function onSearch(event) {
    event.preventDefault();
    setParams({
      q: draft.trim(),
      sort,
      order,
      page: 1,
    });
  }

  // 정렬 셀렉트 변경 시 기본 순서 또는 가격순(asc/desc)으로 쿼리 갱신
  function changeSort(event) {
    const { value } = event.target;
    if (value === "default") setParams({ q, category, page: 1 });
    else setParams({ q, category, sort: "price", order: value, page: 1 });
  }

  // 페이지네이션 버튼 클릭 시 지정한 페이지로 쿼리 갱신
  function changePage(page) {
    setParams({
      q,
      category,
      sort,
      order,
      page,
    });
  }

  // 검색 입력값과 URL 쿼리 파라미터를 모두 초기화
  function handleReset() {
    setDraft("");
    setParams({});
  }

  // 최초 마운트 시 카테고리 목록 1회 조회
  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(API_URL + "/categories");
        if (!response.ok) throw new Error();
        const data = await response.json();
        setCategories(data);
      } catch {
        setCategories(null);
      }
    }
    loadCategories();
  }, []);

  // 검색·필터·정렬·페이지 쿼리가 바뀔 때마다 상품 목록을 다시 조회
  useEffect(() => {
    async function loadProducts() {
      try {
        setStatus("loading");
        // 쿼리 파라미터를 URLSearchParams로 직렬화
        const params = new URLSearchParams({
          q,
          category,
          sort,
          order,
          page,
          limit: LIMIT_NUMBER,
        });
        const response = await fetch(API_URL + "/products?" + params);
        if (!response.ok) throw new Error("상품 요청 실패");
        const data = await response.json();
        setRows(data.items);
        setTotalCount(data.totalCount);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    }
    loadProducts();
  }, [q, category, sort, page, order]);

  // 로딩 여부 파생 값
  const loading = status === "loading";
  // 전체 상품 수 기준 총 페이지 수
  const pages = Math.ceil(totalCount / LIMIT_NUMBER);

  return (
    <section className={styles.section}>
      <h2>오늘의 기묘한 추천 상품</h2>

      {/* 안내 문구 */}
      <p className={styles.description}>
        효과는 확실합니다! 단, 부작용은 책임지지 않습니다.
      </p>

      {/* 카테고리 필터 버튼 영역 (맨 앞에 ""를 넣어 '전체' 버튼 생성) */}
      <div className={styles.category}>
        {categories &&
          ["", ...categories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => changeCategory(category)}
            >
              {category || "전체"}
            </button>
          ))}
      </div>

      {/* 상품명 검색 및 초기화 폼 */}
      <form className={styles["search-form"]} onSubmit={onSearch}>
        <label htmlFor="search-input">상품명</label>
        <input
          id="search-input"
          type="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="상품명을 입력하세요"
        />

        <button type="submit">검색</button>
        <button
          type="button"
          className={styles["filter-reset"]}
          onClick={handleReset}
        >
          초기화
        </button>
      </form>

      {/* 결과 개수 및 정렬 선택 툴바 */}
      <div className={styles.toolbar}>
        {/* 준비 완료 시에만 전체 상품 개수 표시 */}
        <p>{status === "ready" && `전체 ${totalCount}개 상품`}</p>

        {/* 가격 정렬 드롭다운 */}
        <div className={styles["toolbar-sort"]}>
          <label htmlFor="sort">정렬</label>
          <select
            id="sort"
            value={sort === "price" ? order : "default"}
            disabled={loading}
            onChange={changeSort}
          >
            <option value="default">기본 순서</option>
            <option value="asc">낮은 가격순</option>
            <option value="desc">높은 가격순</option>
          </select>
        </div>
      </div>

      {/* 로딩 / 에러 상태 메시지 */}
      {loading && <p>상품을 불러오는 중입니다.</p>}
      {status === "error" && <p>상품을 불러오지 못했습니다.</p>}

      {/* 정상 조회 완료 시 상품 카드 그리드 렌더링 */}
      {status === "ready" && (
        <div className={styles["product-list"]}>
          {rows.map((product) => (
            // 카드 클릭 시 해당 상품의 상세 라우트로 이동
            <Link
              className={styles["product-card"]}
              to={baseAddress + `/product/${product.id}`}
              key={product.id}
            >
              {/* 상품 이모지 */}
              <div className={styles["product-icon"]}>{product.emoji}</div>
              {/* 상품명 */}
              <h3>{product.name}</h3>
              {/* 천 단위 콤마가 적용된 가격 */}
              <div className={styles.price}>
                {product.price.toLocaleString()}원
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* 총 페이지가 2 이상일 때만 페이지네이션 표시 */}
      {pages > 1 && (
        <div className={styles.pagination}>
          <button disabled={page <= 1} onClick={() => changePage(page - 1)}>
            이전
          </button>
          <span>
            {page} / {pages}{" "}
          </span>
          <button disabled={page >= pages} onClick={() => changePage(page + 1)}>
            다음
          </button>
        </div>
      )}
    </section>
  );
}
