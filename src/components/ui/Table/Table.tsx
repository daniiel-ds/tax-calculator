import type { ReactNode } from "react";
import styles from "./Table.module.css";

export interface Column<T> {
  header: string;
  accessor: (item: T) => ReactNode;
  key?: string;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
}

export const Table = <T,>({ data, columns }: TableProps<T>) => {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={col.key || index}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((col, colIndex) => (
                <td key={col.key || colIndex}>{col.accessor(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
