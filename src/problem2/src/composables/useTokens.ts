import { ref, computed, onMounted } from "vue";
import type { Token, TokenPrice } from "@/types";

export function useTokens() {
  const tokens = ref<Token[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const loadTokens = async () => {
    isLoading.value = true;
    error.value = null;

    try {
      const response = await fetch(
        "https://interview.switcheo.com/prices.json"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch token prices");
      }

      const pricesData: TokenPrice[] = await response.json();

      // Process prices data and remove duplicates
      const tokenPricesMap = new Map<string, TokenPrice>();
      pricesData.forEach((item) => {
        if (
          !tokenPricesMap.has(item.currency) ||
          new Date(item.date) >
            new Date(tokenPricesMap.get(item.currency)!.date)
        ) {
          tokenPricesMap.set(item.currency, item);
        }
      });

      // Convert to tokens array with additional metadata
      tokens.value = Array.from(tokenPricesMap.values())
        .filter((token) => token.price > 0)
        .map((token) => ({
          symbol: token.currency,
          price: token.price,
          name: getTokenName(token.currency),
          icon: `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${token.currency}.svg`,
          balance: generateRandomBalance(),
        }))
        .sort((a, b) => a.symbol.localeCompare(b.symbol));

      console.log("Loaded tokens:", tokens.value.length);
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : "Failed to load tokens";
      console.error("Failed to load token prices:", err);
    } finally {
      isLoading.value = false;
    }
  };

  const getTokenName = (symbol: string): string => {
    const tokenNames: Record<string, string> = {
      ETH: "Ethereum",
      USDC: "USD Coin",
      USDT: "Tether USD",
      BTC: "Bitcoin",
      WBTC: "Wrapped Bitcoin",
      ATOM: "Cosmos",
      OSMO: "Osmosis",
      LUNA: "Terra Luna",
      SWTH: "Switcheo",
      USD: "US Dollar",
      BUSD: "Binance USD",
    };
    return tokenNames[symbol] || symbol;
  };

  const generateRandomBalance = (): string => {
    return (Math.random() * 10000).toFixed(2);
  };

  const searchTokens = (query: string) => {
    if (!query.trim()) return tokens.value;

    const lowercaseQuery = query.toLowerCase();
    return tokens.value.filter(
      (token) =>
        token.symbol.toLowerCase().includes(lowercaseQuery) ||
        token.name.toLowerCase().includes(lowercaseQuery)
    );
  };

  const getTokenBySymbol = (symbol: string): Token | undefined => {
    return tokens.value.find((token) => token.symbol === symbol);
  };

  // Computed properties
  const sortedTokens = computed(() =>
    tokens.value.sort((a, b) => a.symbol.localeCompare(b.symbol))
  );

  onMounted(() => {
    loadTokens();
  });

  return {
    tokens: sortedTokens,
    isLoading,
    error,
    loadTokens,
    searchTokens,
    getTokenBySymbol,
  };
}

