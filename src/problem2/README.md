# Currency Swap - Vue 3 + TailwindCSS + TypeScript

A modern, feature-rich currency swap application built with **Vue 3**, **TailwindCSS**, **TypeScript**, and **Headless UI**. This application provides a seamless and intuitive interface for swapping between different cryptocurrencies with real-time pricing data.

## ✨ **Key Features**

### 🏗️ **Modern Tech Stack**
- **Vue 3** with Composition API and `<script setup>` syntax
- **TypeScript** for type safety and better development experience
- **TailwindCSS** for rapid, responsive styling
- **Headless UI** for accessible, unstyled UI components
- **Heroicons** for beautiful, consistent icons
- **Pinia** for state management
- **VueUse** for composable utilities
- **Vite** for lightning-fast development and builds

### 🎨 **Design Excellence**
- **Glass Morphism**: Modern frosted glass effects with backdrop blur
- **Gradient Backgrounds**: Beautiful multi-color gradients
- **Smooth Animations**: Micro-interactions with TailwindCSS animations
- **Responsive Design**: Mobile-first approach with perfect responsiveness
- **Accessibility**: Built with accessibility in mind using Headless UI
- **Modern Typography**: Inter font family for excellent readability

### 💰 **Advanced Functionality**
- **Real-time Token Prices**: Live data from Switcheo API
- **Smart Token Selection**: Modal-based selector with search functionality
- **Exchange Rate Display**: Real-time conversion rates
- **Input Validation**: Comprehensive validation with TypeScript types
- **Balance Checking**: Simulated balance validation
- **Loading States**: Elegant loading animations and disabled states
- **Error Handling**: User-friendly error messages
- **Token Swapping**: One-click direction reversal

### 🔧 **Technical Architecture**

#### **Component Structure**
```
src/
├── components/
│   ├── SwapForm.vue      # Main swap interface
│   └── TokenSelector.vue # Token selection modal
├── composables/
│   └── useTokens.ts      # Token data management
├── stores/
│   └── swap.ts           # Pinia store for swap state
├── types/
│   └── index.ts          # TypeScript type definitions
└── utils/                # Utility functions
```

#### **State Management**
- **Pinia Store**: Centralized state management for swap operations
- **Composables**: Reusable logic for token data fetching
- **Reactive State**: Real-time updates with Vue's reactivity system

#### **Type Safety**
- **Full TypeScript Integration**: End-to-end type safety
- **Interface Definitions**: Clear contracts for all data structures
- **Generic Types**: Flexible, reusable type definitions

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Installation & Development**
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview

# Lint and format
npm run lint
npm run format
```

### **Development Server**
The app will be available at `http://localhost:3000` with hot module replacement enabled.

## 🎯 **Usage Guide**

### **Basic Swap Flow**
1. **Select Source Token**: Click the "From" token selector to choose your input currency
2. **Select Target Token**: Click the "To" token selector to choose your output currency
3. **Enter Amount**: Type the amount you want to swap (validates against balance)
4. **Review Rate**: View the real-time exchange rate and output amount
5. **Swap Direction**: Click the arrow button to reverse the swap direction
6. **Execute Swap**: Click "Confirm Swap" to simulate the transaction

### **Advanced Features**
- **Token Search**: Use the search functionality in token modals for quick selection
- **Balance Validation**: The app prevents swaps exceeding available balance
- **Error Recovery**: Clear, actionable error messages guide user corrections
- **Loading Feedback**: Visual feedback during all operations

## 🏗️ **Architecture Deep Dive**

### **Composition API Usage**
```typescript
// Example from SwapForm.vue
const swapStore = useSwapStore()
const { fromToken, toToken, canSwap } = storeToRefs(swapStore)

const handleSwap = async () => {
  const success = await swapStore.simulateSwap()
  // Handle success/error states
}
```

### **Pinia Store Pattern**
```typescript
// Centralized state with actions and computed properties
export const useSwapStore = defineStore('swap', () => {
  const fromToken = ref<Token | null>(null)
  const canSwap = computed(() => /* validation logic */)
  
  const simulateSwap = async () => {
    // Async operations with loading states
  }
  
  return { fromToken, canSwap, simulateSwap }
})
```

### **Composable Pattern**
```typescript
// Reusable logic for token management
export function useTokens() {
  const tokens = ref<Token[]>([])
  const loadTokens = async () => { /* API logic */ }
  
  return { tokens, loadTokens }
}
```

## 🎨 **Styling System**

### **TailwindCSS Custom Components**
```css
.glass-card {
  @apply bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl;
}

.btn-primary {
  @apply bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600;
}
```

### **Responsive Design**
- **Mobile First**: Optimized for mobile devices
- **Flexible Layouts**: Uses CSS Grid and Flexbox
- **Touch Friendly**: Large tap targets and smooth interactions
- **Cross-browser**: Consistent experience across modern browsers

## 🔒 **Validation & Error Handling**

### **Input Validation**
- **Real-time Validation**: Instant feedback as users type
- **Type Safety**: TypeScript prevents runtime errors
- **Balance Checking**: Prevents impossible transactions
- **Format Validation**: Ensures valid numeric inputs

### **Error States**
- **Network Errors**: Graceful handling of API failures
- **User Input Errors**: Clear, actionable error messages
- **Loading States**: Prevents multiple submissions
- **Recovery Options**: Easy ways to correct errors

## 📱 **Mobile Optimization**

### **Touch Experience**
- **Large Touch Targets**: Minimum 44px touch targets
- **Smooth Scrolling**: Optimized for mobile scrolling
- **Modal Behavior**: Full-screen modals on small screens
- **Input Handling**: Proper keyboard modes for numeric inputs

### **Performance**
- **Lazy Loading**: Components loaded on demand
- **Optimized Images**: Efficient token icon loading
- **Minimal Bundle**: Tree-shaking eliminates unused code
- **Fast Rendering**: Optimized for 60fps animations

## 🌐 **API Integration**

### **Token Price Data**
- **Source**: `https://interview.switcheo.com/prices.json`
- **Processing**: Deduplicates and filters valid prices
- **Caching**: Single load with reactive updates
- **Error Handling**: Graceful fallbacks for network issues

### **Token Icons**
- **Dynamic Loading**: Icons loaded from Switcheo repository
- **Error Handling**: Graceful fallbacks for missing icons
- **Performance**: Lazy loading with error boundaries

## 🔧 **Development Tools**

### **TypeScript Configuration**
- **Strict Mode**: Maximum type safety
- **Path Mapping**: Clean import statements with `@/` aliases
- **Vue Support**: Full TypeScript integration with Vue 3

### **ESLint & Prettier**
- **Code Quality**: Automated linting and formatting
- **Vue Rules**: Vue-specific linting rules
- **TypeScript Support**: Full TypeScript linting

### **Vite Configuration**
- **Fast HMR**: Instant updates during development
- **Optimized Builds**: Production-ready optimizations
- **Plugin System**: Vue, TypeScript, and other plugins

## 🚀 **Production Deployment**

### **Build Optimization**
- **Tree Shaking**: Eliminates unused code
- **Code Splitting**: Efficient chunk loading
- **Asset Optimization**: Minified CSS and JavaScript
- **Modern Output**: ES modules with fallbacks

### **Performance Metrics**
- **Bundle Size**: Optimized for fast loading
- **Runtime Performance**: 60fps animations
- **Accessibility**: WCAG compliant interface
- **SEO Ready**: Proper meta tags and structure

---

Built with ❤️ using Vue 3, TailwindCSS, TypeScript, and modern web development best practices.

