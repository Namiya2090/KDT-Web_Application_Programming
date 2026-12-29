import styles from "./search-form.module.css";

export function SearchForm({ q, sorted, submit }) {
  return (
    <form onSubmit={submit} className={styles.form}>
      <label htmlFor="song-title" className={styles.label}>
        곡 제목
      </label>
      <input
        id="song-title"
        name="q"
        defaultValue={q}
        className={styles.input}
      />
      <span className={styles.sortOption}>
        <input
          id="sort"
          name="sort"
          type="checkbox"
          value="title"
          defaultChecked={sorted}
          className={styles.checkbox}
        />
        <label htmlFor="sort" className={styles.sortLabel}>
          제목순
        </label>
      </span>
      <button type="submit" className={styles.submitButton}>
        검색
      </button>
    </form>
  );
}
