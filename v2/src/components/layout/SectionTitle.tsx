import styles from "./SectionTitle.module.css";

type SectionTitleProps = {
  number: string;
  children: string;
  className?: string;
  muted?: boolean;
};

export function SectionTitle({
  number,
  children,
  className = "",
  muted = false,
}: SectionTitleProps) {
  return (
    <p
      className={`${styles.title} ${muted ? styles.muted : ""} ${className}`}
    >
      <span>{number}</span>
      {children}
    </p>
  );
}

