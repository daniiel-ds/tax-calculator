import { useTaxBrackets } from "../../hooks/useTaxBrackets";
import { calculateTax } from "../../logic/taxUtils";
import { AxiosError } from "axios";
import { useState } from "react";
import { TaxForm, type FormInputs } from "../TaxForm/TaxForm";
import { TaxResults } from "../TaxResults/TaxResults";
import resultStyles from "../TaxResults/TaxResults.module.css";

interface BackendErrorItem {
  code: string;
  field: string;
  message: string;
}

interface BackendErrorResponse {
  errors: BackendErrorItem[];
}
export const TaxCalculator = () => {
  const [submission, setSubmission] = useState<FormInputs | null>(null);

  const { data, isLoading, isError, error } = useTaxBrackets(
    submission?.year || "",
    !!submission,
  );

  const onSubmit = (formData: FormInputs) => {
    setSubmission(formData);
  };

  const results =
    data && submission
      ? calculateTax(Number(submission.salary), data.tax_brackets)
      : null;

  let backendMessages: string[] = [];

  if (isError && error) {
    const axiosError = error as AxiosError<BackendErrorResponse>;

    const errorsArray = axiosError.response?.data?.errors;

    if (errorsArray && Array.isArray(errorsArray)) {
      backendMessages = errorsArray.map((err) => err.message);
    }
  }

  return (
    <div>
      <TaxForm onSubmit={onSubmit} isLoading={isLoading} />

      {isError && (
        <div className={resultStyles.errorBox}>
          <strong>Error:</strong>
          <div>'{(error as Error).message}'</div>

          {backendMessages.length > 0 && (
            <div className={resultStyles.backendErrors}>
              <strong>Errors:</strong>
              <ul className={resultStyles.errorList}>
                {backendMessages.map((msg, index) => (
                  <li key={index}>{msg}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {results && !isLoading && !isError && <TaxResults results={results} />}
    </div>
  );
};
