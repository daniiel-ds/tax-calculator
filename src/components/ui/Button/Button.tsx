import type { ComponentProps } from "react";
import styles from "./Button.module.css";

interface ButtonProps extends ComponentProps<"button"> {
  isLoading?: boolean;
}

export const Button = ({
  children,
  isLoading,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={styles.button}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};
