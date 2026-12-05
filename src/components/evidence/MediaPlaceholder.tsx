import styles from "./MediaPlaceholder.module.css";

type Props = {
  code: string;
  title: string;
  assetTodo: string;
  safetyNote?: string;
};

export function MediaPlaceholder({ code, title, assetTodo, safetyNote }: Props) {
  return (
    <figure className={styles.frame}>
      <div className={styles.inner}>
        <span className="mono-label">{code} / ASSET PLACEHOLDER</span>
        <p className={styles.title}>{title}</p>
        <p className={styles.todo}>
          <strong>TODO:</strong> {assetTodo}
        </p>
        {safetyNote && <p className={styles.safety}>{safetyNote}</p>}
      </div>
    </figure>
  );
}
