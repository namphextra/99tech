<template>
  <div>
    <button @click="openModal" :class="buttonClass" class="token-button">
      <div v-if="selectedToken" class="flex items-center gap-2 flex-1 min-w-0">
        <img
          :src="selectedToken.icon"
          :alt="selectedToken.symbol"
          class="w-6 h-6 rounded-full object-cover flex-shrink-0"
          @error="onImageError"
        />
        <span class="font-semibold text-gray-900 truncate text-sm">
          {{ selectedToken.symbol }}
        </span>
      </div>
      <div v-else class="flex items-center gap-2 flex-1 min-w-0">
        <div class="w-6 h-6 bg-gray-200 rounded-full flex-shrink-0"></div>
        <span class="text-gray-500 font-medium text-sm">Select</span>
      </div>
      <ChevronDownIcon class="w-4 h-4 text-gray-400 flex-shrink-0" />
    </button>

    <!-- Token Selection Modal -->
    <TransitionRoot appear :show="isOpen" as="template">
      <Dialog as="div" @close="closeModal" class="relative z-50">
        <TransitionChild
          as="template"
          enter="duration-300 ease-out"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="duration-200 ease-in"
          leave-from="opacity-100"
          leave-to="opacity-0"
        >
          <div class="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        </TransitionChild>

        <div class="fixed inset-0 overflow-y-auto">
          <div
            class="flex min-h-full items-center justify-center p-4 text-center"
          >
            <TransitionChild
              as="template"
              enter="duration-300 ease-out"
              enter-from="opacity-0 scale-95"
              enter-to="opacity-100 scale-100"
              leave="duration-200 ease-in"
              leave-from="opacity-100 scale-100"
              leave-to="opacity-0 scale-95"
            >
              <DialogPanel
                class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all"
              >
                <DialogTitle
                  as="h3"
                  class="text-lg font-semibold leading-6 text-gray-900 mb-4"
                >
                  Select a Token
                </DialogTitle>

                <!-- Search Input -->
                <div class="mb-4">
                  <input
                    v-model="searchQuery"
                    type="text"
                    placeholder="Search tokens..."
                    class="input-field"
                    ref="searchInput"
                  />
                </div>

                <!-- Token List -->
                <div class="max-h-80 overflow-y-auto space-y-1">
                  <div
                    v-for="token in filteredTokens"
                    :key="token.symbol"
                    @click="selectToken(token)"
                    class="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <img
                      :src="token.icon"
                      :alt="token.symbol"
                      class="w-10 h-10 rounded-full object-cover"
                      @error="onImageError"
                    />
                    <div class="flex-1 min-w-0">
                      <div class="font-semibold text-gray-900">
                        {{ token.symbol }}
                      </div>
                      <div class="text-sm text-gray-500">{{ token.name }}</div>
                    </div>
                    <div class="text-right">
                      <div class="text-sm font-medium text-gray-900">
                        ${{ token.price.toFixed(6) }}
                      </div>
                      <div class="text-xs text-gray-500">
                        Balance: {{ token.balance }}
                      </div>
                    </div>
                  </div>

                  <div
                    v-if="filteredTokens.length === 0"
                    class="text-center py-8 text-gray-500"
                  >
                    No tokens found
                  </div>
                </div>

                <div class="mt-6 flex justify-end">
                  <button
                    type="button"
                    @click="closeModal"
                    class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from "vue";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  TransitionChild,
  TransitionRoot,
} from "@headlessui/vue";
import { ChevronDownIcon } from "@heroicons/vue/24/outline";
import { useTokens } from "@/composables/useTokens";
import type { Token } from "@/types";

interface Props {
  selectedToken?: Token | null;
  buttonClass?: string;
}

interface Emits {
  (e: "select", token: Token): void;
}

const props = withDefaults(defineProps<Props>(), {
  selectedToken: null,
  buttonClass: "",
});

const emit = defineEmits<Emits>();

const { tokens, searchTokens } = useTokens();

const isOpen = ref(false);
const searchQuery = ref("");
const searchInput = ref<HTMLInputElement>();

const filteredTokens = computed(() => {
  return searchTokens(searchQuery.value);
});

const openModal = () => {
  isOpen.value = true;
  searchQuery.value = "";
  nextTick(() => {
    searchInput.value?.focus();
  });
};

const closeModal = () => {
  isOpen.value = false;
  searchQuery.value = "";
};

const selectToken = (token: Token) => {
  emit("select", token);
  closeModal();
};

const onImageError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.style.display = "none";
};
</script>
