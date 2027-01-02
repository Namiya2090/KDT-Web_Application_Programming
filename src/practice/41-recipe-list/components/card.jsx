import { Link } from "react-router";
import styles from "../recipe-list.module.css";

export default function Card({ recipe }) {
  return (
    <Link to={`recipes/${recipe.id}`}>
      <article className={styles.card}>
        <img
          className={styles.cardImage}
          src={recipe.image}
          alt={recipe.title}
        />
        <h2 className={styles.cardTitle}>{recipe.title}</h2>
        <p className={styles.cookTime}>조리 시간 {recipe.minutes}분</p>
      </article>
    </Link>
  );
}
