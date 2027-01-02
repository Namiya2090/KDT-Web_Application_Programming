import recipes from "../data/recipes";
import Card from "./card";
import styles from "../recipe-list.module.css";

export default function List() {
  return (
    <main className={styles.main}>
      <h1 className={styles.mainTitle}>냉장고 재료로 요리 고르기</h1>
      <div className={styles.container}>
        {recipes.map((recipe) => {
          return <Card key={recipe.id} recipe={recipe} />;
        })}
      </div>
    </main>
  );
}
