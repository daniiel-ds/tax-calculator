import { useQuery } from "@tanstack/react-query";
import type { TaxApiResponse } from "../types";
import { apiClient } from "../api/client";

const fetchTaxBrackets = async (year: string): Promise<TaxApiResponse> => {
  const { data } = await apiClient.get<TaxApiResponse>(`/tax-year/${year}`);
  return data;
};

export const useTaxBrackets = (year: string, isEnabled: boolean) => {
  return useQuery({
    queryKey: ["tax-brackets", year],
    queryFn: () => fetchTaxBrackets(year),
    enabled: isEnabled,
    retry: 0,
    staleTime: 0,
  });
};
