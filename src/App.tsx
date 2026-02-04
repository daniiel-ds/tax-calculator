import { TaxCalculator } from "./features/calculator/components/TaxCalculator/TaxCalculator";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Title } from "./components/ui/Title/Title";
import styles from "./App.module.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className={styles.layout}>
        <header className={styles.header}>
          <Title variant="page" as="h1" align="center" value="Tax Calculator" />
          <Title variant="subtitle" as="p" align="center">
            Calculate your annual Taxes
          </Title>
        </header>
        <main className={styles.mainContent}>
          <TaxCalculator />
        </main>
        <footer className={styles.footer}>
          © 2026 Tax Calculator - Frontend Challenge
        </footer>
      </div>
    </QueryClientProvider>
  );
}

export default App;
