import { useForm } from "react-hook-form";
import { Title } from "../../../../components/ui/Title/Title";
import { Input } from "../../../../components/ui/Input/Input";
import { Dropdown } from "../../../../components/ui/Dropdown/Dropdown";
import { Button } from "../../../../components/ui/Button/Button";
import { Card } from "../../../../components/ui/Card/Card";
import styles from "./TaxForm.module.css";

export interface FormInputs {
  salary: number;
  year: string;
}

interface TaxFormProps {
  onSubmit: (data: FormInputs) => void;
  isLoading: boolean;
}

const YEAR_OPTIONS = [
  { value: "2019", label: "2019" },
  { value: "2020", label: "2020" },
  { value: "2021", label: "2021" },
  { value: "2022", label: "2022" },
  { value: "2023", label: "2023" },
  { value: "2024", label: "2024" },
  { value: "2025", label: "2025" },
];

export const TaxForm = ({ onSubmit, isLoading }: TaxFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>();

  return (
    <Card className={styles.formCard}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Title variant="card" as="h2" align="center">
          Tax Calculator
        </Title>

        <Input
          id="salary"
          label="Annual Income"
          type="number"
          step="0.01"
          error={errors.salary?.message}
          {...register("salary", {
            required: "Salary is required",
            min: { value: 0, message: "Salary must be positive" },
          })}
        />

        <Dropdown
          id="year"
          label="Tax Year"
          options={YEAR_OPTIONS}
          error={errors.year?.message}
          {...register("year", { required: "Year is required" })}
        />

        <div className={styles.actions}>
          <Button type="submit" isLoading={isLoading}>
            Calculate Tax
          </Button>
        </div>
      </form>
    </Card>
  );
};
