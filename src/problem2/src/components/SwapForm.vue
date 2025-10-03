<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="glass-card rounded-3xl p-8 w-full max-w-md animate-fade-in">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Currency Swap</h1>
        <p class="text-gray-600">Exchange your assets instantly</p>
      </div>

      <!-- Swap Form -->
      <form @submit.prevent="handleSwap" class="space-y-6">
        <!-- From Section -->
        <div class="space-y-3">
          <div class="flex justify-between items-center">
            <label class="text-sm font-medium text-gray-700">You Send</label>
            <div class="text-xs text-gray-500">
              Balance: {{ fromToken?.balance || "--" }}
            </div>
          </div>

          <div class="glass-card rounded-2xl p-4">
            <div class="flex items-center gap-3">
              <input
                v-model="fromAmount"
                type="text"
                inputmode="decimal"
                placeholder="0.00"
                class="flex-1 min-w-0 text-2xl font-semibold bg-transparent border-none outline-none placeholder-gray-400"
                @input="onFromAmountChange"
              />
              <div class="flex-shrink-0">
                <TokenSelector
                  :selected-token="fromToken"
                  @select="setFromToken"
                />
              </div>
            </div>
          </div>

          <!-- Error Message -->
          <div v-if="amountError" class="text-sm text-red-500 animate-slide-in">
            {{ amountError }}
          </div>
        </div>

        <!-- Swap Arrow -->
        <div class="flex justify-center">
          <button
            type="button"
            @click="swapTokens"
            class="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transform hover:rotate-180 transition-all duration-300 border border-gray-200"
            :disabled="!fromToken || !toToken"
          >
            <ArrowsUpDownIcon class="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <!-- To Section -->
        <div class="space-y-3">
          <div class="flex justify-between items-center">
            <label class="text-sm font-medium text-gray-700">You Receive</label>
            <div class="text-xs text-gray-500">
              Balance: {{ toToken?.balance || "--" }}
            </div>
          </div>

          <div class="glass-card rounded-2xl p-4">
            <div class="flex items-center gap-3">
              <input
                :value="toAmount"
                type="text"
                placeholder="0.00"
                readonly
                class="flex-1 min-w-0 text-2xl font-semibold bg-transparent border-none outline-none placeholder-gray-400 cursor-default"
              />
              <div class="flex-shrink-0">
                <TokenSelector :selected-token="toToken" @select="setToToken" />
              </div>
            </div>
          </div>
        </div>

        <!-- Exchange Rate -->
        <div
          v-if="exchangeRate && fromToken && toToken"
          class="glass-card rounded-xl p-4 animate-slide-in"
        >
          <div class="flex justify-between items-center text-sm">
            <span class="text-gray-600">Exchange Rate</span>
            <span class="font-semibold text-gray-900">
              1 {{ fromToken.symbol }} = {{ exchangeRate.toFixed(6) }}
              {{ toToken.symbol }}
            </span>
          </div>
        </div>

        <!-- General Error -->
        <div
          v-if="error && !amountError"
          class="text-sm text-red-500 text-center animate-slide-in"
        >
          {{ error }}
        </div>

        <!-- Swap Button -->
        <button
          type="submit"
          :disabled="!canSwap"
          class="w-full btn-primary relative overflow-hidden"
          :class="{ 'animate-bounce-light': isSuccessful }"
        >
          <span v-if="!isLoading" class="flex items-center justify-center">
            {{ getButtonText() }}
          </span>

          <!-- Loading Spinner -->
          <div
            v-if="isLoading"
            class="flex items-center justify-center space-x-3"
          >
            <div
              class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
            ></div>
            <span>Processing...</span>
          </div>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { ArrowsUpDownIcon } from "@heroicons/vue/24/outline";
import TokenSelector from "./TokenSelector.vue";
import { useSwapStore } from "@/stores/swap";
import { storeToRefs } from "pinia";

const swapStore = useSwapStore();
const {
  fromToken,
  toToken,
  fromAmount,
  toAmount,
  isLoading,
  error,
  exchangeRate,
  isValidAmount,
  hasInsufficientBalance,
  canSwap,
} = storeToRefs(swapStore);

const isSuccessful = ref(false);

// Computed properties
const amountError = computed(() => {
  if (!fromAmount.value) return null;
  if (!isValidAmount.value) return "Please enter a valid amount";
  if (hasInsufficientBalance.value) return "Insufficient balance";
  return null;
});

// Methods
const setFromToken = (token: any) => {
  swapStore.setFromToken(token);
};

const setToToken = (token: any) => {
  swapStore.setToToken(token);
};

const onFromAmountChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  swapStore.setFromAmount(target.value);
};

const swapTokens = () => {
  swapStore.swapTokens();
};

const getButtonText = () => {
  if (isSuccessful.value) return "Swap Successful!";
  if (!fromToken.value || !toToken.value) return "Select tokens to continue";
  if (!fromAmount.value || !isValidAmount.value) return "Enter amount to swap";
  return "Confirm Swap";
};

const handleSwap = async () => {
  if (!canSwap.value) return;

  const success = await swapStore.simulateSwap();
  if (success) {
    isSuccessful.value = true;
    setTimeout(() => {
      isSuccessful.value = false;
    }, 2000);
  }
};

// Watch for errors and clear them after input changes
watch([fromAmount, fromToken, toToken], () => {
  swapStore.clearError();
});
</script>
