import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Token } from "@/types";

export const useSwapStore = defineStore("swap", () => {
  // State
  const fromToken = ref<Token | null>(null);
  const toToken = ref<Token | null>(null);
  const fromAmount = ref("");
  const toAmount = ref("");
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // Computed
  const exchangeRate = computed(() => {
    if (!fromToken.value || !toToken.value) return null;
    return fromToken.value.price / toToken.value.price;
  });

  const isValidAmount = computed(() => {
    const amount = parseFloat(fromAmount.value);
    return !isNaN(amount) && amount > 0;
  });

  const hasInsufficientBalance = computed(() => {
    if (!fromToken.value || !isValidAmount.value) return false;
    return parseFloat(fromAmount.value) > parseFloat(fromToken.value.balance);
  });

  const canSwap = computed(() => {
    return (
      fromToken.value &&
      toToken.value &&
      isValidAmount.value &&
      !hasInsufficientBalance.value &&
      !isLoading.value
    );
  });

  // Actions
  const setFromToken = (token: Token | null) => {
    fromToken.value = token;
    if (token && toToken.value && token.symbol === toToken.value.symbol) {
      toToken.value = null;
      toAmount.value = "";
    }
    calculateToAmount();
  };

  const setToToken = (token: Token | null) => {
    toToken.value = token;
    if (token && fromToken.value && token.symbol === fromToken.value.symbol) {
      fromToken.value = null;
      fromAmount.value = "";
    }
    calculateToAmount();
  };

  const setFromAmount = (amount: string) => {
    fromAmount.value = amount;
    calculateToAmount();
  };

  const calculateToAmount = () => {
    if (!fromToken.value || !toToken.value || !fromAmount.value) {
      toAmount.value = "";
      return;
    }

    const amount = parseFloat(fromAmount.value);
    if (isNaN(amount) || amount <= 0) {
      toAmount.value = "";
      return;
    }

    const rate = exchangeRate.value;
    if (rate) {
      toAmount.value = (amount * rate).toFixed(6);
    }
  };

  const swapTokens = () => {
    if (!fromToken.value || !toToken.value) return;

    // Swap tokens
    const tempToken = fromToken.value;
    fromToken.value = toToken.value;
    toToken.value = tempToken;

    // Swap amounts
    const tempAmount = fromAmount.value;
    fromAmount.value = toAmount.value;
    toAmount.value = tempAmount;

    // Recalculate
    calculateToAmount();
    clearError();
  };

  const setError = (message: string) => {
    error.value = message;
  };

  const clearError = () => {
    error.value = null;
  };

  const setLoading = (loading: boolean) => {
    isLoading.value = loading;
  };

  const reset = () => {
    fromAmount.value = "";
    toAmount.value = "";
    clearError();
  };

  const simulateSwap = async () => {
    if (!canSwap.value) return false;

    setLoading(true);
    clearError();

    try {
      // Simulate network delay
      await new Promise((resolve) => {
        setTimeout(resolve, 2000 + Math.random() * 1000);
      });

      // Simulate success
      reset();
      return true;
      // oxlint-disable-next-line no-unused-vars
    } catch (_err) {
      setError("Swap failed. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    fromToken,
    toToken,
    fromAmount,
    toAmount,
    isLoading,
    error,

    // Computed
    exchangeRate,
    isValidAmount,
    hasInsufficientBalance,
    canSwap,

    // Actions
    setFromToken,
    setToToken,
    setFromAmount,
    swapTokens,
    setError,
    clearError,
    setLoading,
    reset,
    simulateSwap,
  };
});
