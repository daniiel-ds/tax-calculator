import { calculateTax } from "./taxUtils";
import type { TaxBracket } from "../types";

const mockBrackets: TaxBracket[] = [
  { min: 0, max: 50000, rate: 0.15 },
  { min: 50000, max: 100000, rate: 0.205 },
  { min: 100000, rate: 0.33 },
];

describe("calculateTax Logic", () => {
  it("should calculate 0 tax for 0 income", () => {
    const result = calculateTax(0, mockBrackets);
    expect(result.totalTax).toBe(0);
    expect(result.effectiveRate).toBe(0);
  });

  it("should calculate tax correctly for first bracket", () => {
    const result = calculateTax(50000, mockBrackets);
    expect(result.totalTax).toBe(7500);
  });

  it("should calculate progressive tax correctly", () => {
    const result = calculateTax(100000, mockBrackets);
    expect(result.totalTax).toBe(17750);
    expect(result.taxPerBand).toHaveLength(2);
  });

  it("should handle the top bracket (infinite max)", () => {
    const result = calculateTax(200000, mockBrackets);
    expect(result.totalTax).toBe(50750);
  });
});
