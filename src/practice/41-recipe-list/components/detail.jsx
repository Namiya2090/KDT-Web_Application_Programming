import { Link, useParams } from "react-router";
import recipes from "../data/recipes";
import styles from "../recipe-list.module.css";

export default function Detail() {
  const { id } = useParams();
  const recipe = recipes.find((item) => item.id === Number(id));

  return (
    <main className={styles.main}>
      <Link className={styles.back} to="/41-recipe-list">
        목록으로 돌아가기
      </Link>
      <article className={styles.detail}>
        <img
          className={styles.detailImage}
          src={recipe.image}
          alt={recipe.title}
        />
        <div className={styles.cookInfo}>
          <div className={styles.cookTitle}>
            <h1>{recipe.title}</h1>
            <p>조리 시간 {recipe.minutes}분</p>
          </div>
          <div>
            <h2 className={styles.cookDetailTitle}>재료</h2>
            <p>{recipe.ingredients.join(", ")}</p>
          </div>
          <div>
            <h2 className={styles.cookDetailTitle}>조리 순서</h2>
            <ol className={styles.cookSteps}>
              {recipe.steps.map((step) => {
                return <li key={step}>{step}</li>;
              })}
            </ol>
          </div>
        </div>
      </article>
    </main>
  );
}
