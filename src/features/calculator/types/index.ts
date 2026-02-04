export interface TaxBracket {
  min: number;
  max?: number;
  rate: number;
}

export interface TaxBand {
  band: string;
  taxAmount: number;
  rate: number;
}

export interface TaxCalculationResult {
  totalTax: number;
  effectiveRate: number;
  taxPerBand: TaxBand[];
}

export interface TaxApiResponse {
  tax_brackets: TaxBracket[];
}
