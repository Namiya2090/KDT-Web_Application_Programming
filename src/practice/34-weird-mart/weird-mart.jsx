import { useState, useEffect } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/layout";
import Store from "./components/store";
import Product from "./components/product";
import Cart from "./components/cart";

const WEIRD_MART_LS_KEY = {
  bag: "weird_mart_bag",
};
const WEIRD_MART_BAG_KEY = WEIRD_MART_LS_KEY.bag;

export default function WeirdMart() {
  const localData = JSON.parse(localStorage.getItem(WEIRD_MART_BAG_KEY));
  const [bag, setBag] = useState(() => localData ?? []);

  let money = 10000;

  for (let i = 0; i < bag.length; i++) {
    money -= bag[i].price;
  }

  // 물건 구매 함수
  function handleBuy(product) {
    if (money < product.price) return alert("잔액이 부족합니다!");
    setBag([...bag, product]);
    alert(`${product.name} 구매 완료`);
  }

  // 가방 비우기 함수
  function handleReset() {
    setBag([]);
  }

  // 가방 안 물품 배열에 변화가 생기면 로컬 스토리지에 저장
  useEffect(() => {
    localStorage.setItem(WEIRD_MART_BAG_KEY, JSON.stringify(bag));
  }, [bag]);

  return (
    <Routes>
      <Route path="/" element={<Layout money={money} />}>
        <Route index element={<Store />} />
        <Route path="/product/:id" element={<Product onBuy={handleBuy} />} />
        <Route
          path="/cart"
          element={<Cart cart={bag} onReset={handleReset} />}
        />
      </Route>
    </Routes>
  );
}
