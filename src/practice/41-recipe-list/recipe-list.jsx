import { Route, Routes } from "react-router";
import List from "./components/list";
import Detail from "./components/detail";

export default function RecipeList() {
  return (
    <Routes>
      <Route index element={<List />} />
      <Route path="/recipes/:id" element={<Detail />} />
    </Routes>
  );
}
