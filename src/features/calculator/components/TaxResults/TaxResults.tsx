import type { TaxCalculationResult, TaxBand } from "../../types";
import { formatCurrency } from "../../logic/taxUtils";
import { Title } from "../../../../components/ui/Title/Title";
import { Card } from "../../../../components/ui/Card/Card";
import { Table, type Column } from "../../../../components/ui/Table/Table";
import styles from "./TaxResults.module.css";

interface TaxResultsProps {
  results: TaxCalculationResult;
}

export const TaxResults = ({ results }: TaxResultsProps) => {
  const columns: Column<TaxBand>[] = [
    {
      header: "Tax Bracket",
      accessor: (row) => row.band,
    },
    {
      header: "Rate",
      accessor: (row) => `${(row.rate * 100).toFixed(2)}%`,
    },
    {
      header: "Amount",
      accessor: (row) => formatCurrency(row.taxAmount),
    },
  ];

  return (
    <Card className={styles.resultsCard}>
      <div className={styles.summary}>
        <div>
          <Title variant="label" as="h3" value="Total Taxes" />
          <p className={styles.total}>{formatCurrency(results.totalTax)}</p>
        </div>
        <div>
          <Title variant="label" as="h3" value="Effective Rate" />
          <p className={styles.rate}>
            {(results.effectiveRate * 100).toFixed(2)}%
          </p>
        </div>
      </div>
      {results.totalTax !== 0 && (
        <>
          <Title variant="label" as="h3" value="Tax Bands Breakdown" />
          <Table data={results.taxPerBand} columns={columns} />
        </>
      )}
    </Card>
  );
};
