import type { ComponentProps } from "react";
import styles from "./Dropdown.module.css";

interface Option {
  value: string | number;
  label: string;
}

interface DropdownProps extends ComponentProps<"select"> {
  label: string;
  options: Option[];
  error?: string;
  placeholder?: string;
}

export const Dropdown = ({
  label,
  options,
  error,
  placeholder = "Select an option",
  ...props
}: DropdownProps) => {
  return (
    <div className={styles.group}>
      <label htmlFor={props.id} className={styles.label}>
        {label}
      </label>
      <select className={styles.select} {...props}>
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};
