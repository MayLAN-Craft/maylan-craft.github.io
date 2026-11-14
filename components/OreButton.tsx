import type { ReactNode } from "react";
import styles from "./OreButton.module.css";

type Props = {
  href: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  children: ReactNode;
};

export function OreButton({ href, variant = "primary", size = "md", children }: Props) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]} ${styles[size]}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className={styles.label}>{children}</span>
    </a>
  );
}
