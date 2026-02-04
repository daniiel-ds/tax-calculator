import type { ReactNode, ElementType } from "react";
import clsx from "clsx";
import styles from "./Title.module.css";

type TitleVariant = "page" | "card" | "subtitle" | "label";

type TitleAlign = "left" | "center" | "right";

interface TitleProps {
  children?: ReactNode;
  variant?: TitleVariant;
  as?: ElementType;
  align?: TitleAlign;
  className?: string;
  value?: string;
}

export const Title = ({
  children,
  variant = "page",
  as = "span",
  align = "left",
  className,
  value,
}: TitleProps) => {
  const Tag = as;

  return (
    <Tag className={clsx(styles[variant], styles[`align-${align}`], className)}>
      {value || children}
    </Tag>
  );
};
