import { Routes, Route } from "react-router";
import Header from "./components/header";
import Home from "./components/home";
import Detail from "./components/detail";

export default function StageDetail() {
  return (
    <>
      <Header />
      <Routes>
        <Route>
          {/* 첫 화면은 Home 컴포넌트 */}
          <Route index element={<Home />} />
          {/* id값에 따른 Detail 컴포넌트 */}
          <Route path="/events/:id" element={<Detail />} />
        </Route>
      </Routes>
    </>
  );
}
