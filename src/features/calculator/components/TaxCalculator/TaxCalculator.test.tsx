import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaxCalculator } from "./TaxCalculator";
import { useTaxBrackets } from "../../hooks/useTaxBrackets";
import "@testing-library/jest-dom";

jest.mock("../../hooks/useTaxBrackets");
const mockUseTaxBrackets = useTaxBrackets as jest.Mock;

const mockTaxData = {
  tax_brackets: [
    { min: 0, max: 50000, rate: 0.15 },
    { min: 50000, max: 100000, rate: 0.205 },
  ],
};

describe("TaxCalculator Component", () => {
  const user = userEvent.setup();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const submitForm = async (salary: string, year: string) => {
    await user.type(screen.getByLabelText(/annual income/i), salary);
    await user.selectOptions(screen.getByLabelText(/tax year/i), year);
    await user.click(screen.getByRole("button", { name: /calculate tax/i }));
  };

  it("should render the initial empty form", () => {
    mockUseTaxBrackets.mockReturnValue({ data: null, isLoading: false });
    render(<TaxCalculator />);

    expect(screen.getByText(/tax calculator/i)).toBeInTheDocument();
    expect(screen.queryByText(/total taxes/i)).not.toBeInTheDocument();
  });

  it("should calculate and display taxes correctly", async () => {
    mockUseTaxBrackets.mockReturnValue({
      data: mockTaxData,
      isLoading: false,
    });

    render(<TaxCalculator />);
    await submitForm("60000", "2021");

    await waitFor(() => {
      expect(screen.getByText(/total taxes/i)).toBeInTheDocument();
      expect(screen.getAllByText(/\$9,550\.00/i).length).toBeGreaterThan(0);

      expect(screen.getByText(/15\.92/i)).toBeInTheDocument();
    });
  });

  it("should not display the breakdown table when total tax is 0", async () => {
    mockUseTaxBrackets.mockReturnValue({
      data: mockTaxData,
      isLoading: false,
    });

    render(<TaxCalculator />);

    await submitForm("0", "2021");

    await waitFor(() => {
      expect(screen.getByText(/total taxes/i)).toBeInTheDocument();
      expect(screen.getByText(/\$0\.00/i)).toBeInTheDocument();

      expect(
        screen.queryByText(/tax bands breakdown/i),
      ).not.toBeInTheDocument();
      expect(screen.queryByRole("table")).not.toBeInTheDocument();
    });
  });

  it("should calculate and display the results table correctly", async () => {
    mockUseTaxBrackets.mockReturnValue({
      data: mockTaxData,
      isLoading: false,
    });

    render(<TaxCalculator />);
    await submitForm("60000", "2021");

    await waitFor(() => {
      expect(screen.getByText(/total taxes/i)).toBeInTheDocument();

      const table = screen.getByRole("table");
      expect(table).toBeInTheDocument();

      const headerCells = screen.getAllByRole("columnheader");
      expect(headerCells[0]).toHaveTextContent(/tax bracket/i);
      expect(headerCells[1]).toHaveTextContent(/rate/i);
      expect(headerCells[2]).toHaveTextContent(/amount/i);

      const allRows = screen.getAllByRole("row");
      const dataRows = allRows.slice(1);

      expect(dataRows).toHaveLength(2);

      expect(within(dataRows[0]).getByText(/15.00%/i)).toBeInTheDocument();
      expect(within(dataRows[0]).getByText(/\$7,500\.00/i)).toBeInTheDocument();

      expect(within(dataRows[1]).getByText(/20.50%/i)).toBeInTheDocument();
      expect(within(dataRows[1]).getByText(/\$2,050\.00/i)).toBeInTheDocument();
    });
  });

  it("should show error messages when API fails", async () => {
    mockUseTaxBrackets.mockReturnValue({
      data: null,
      isLoading: false,
      isError: true,
      error: {
        message: "Network Error",
        response: { data: { errors: [{ message: "Tax year not found" }] } },
      },
    });

    render(<TaxCalculator />);
    await submitForm("50000", "2021");

    await waitFor(() => {
      expect(screen.getByText(/tax year not found/i)).toBeInTheDocument();
    });
  });

  it("should disable button while loading", () => {
    mockUseTaxBrackets.mockReturnValue({ isLoading: true });
    render(<TaxCalculator />);

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });
});
