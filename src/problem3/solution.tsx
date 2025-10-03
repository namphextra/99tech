// # Task: Code Review Analysis

// ## ISSUES IDENTIFIED:

// ### 1. TYPE ERRORS:
// - `WalletBalance` interface missing `blockchain` property
// - `lhsPriority` is undefined (should be `balancePriority`)
// - `FormattedWalletBalance` type used incorrectly in rows mapping
// - `blockchain` parameter uses `any` type instead of proper typing

// ### 2. LOGIC ERRORS:
// - Filter logic is inverted: returns `true` for amounts <= 0 (should exclude them)
// - Sort function missing return value for equal priorities
// - Variable name inconsistency (`lhsPriority` vs `balancePriority`)

// ### 3. PERFORMANCE INEFFICIENCIES:
// - `formattedBalances` calculated but never used (dead code)
// - `getPriority` function called multiple times for same blockchain during sorting
// - `prices` included in useMemo dependencies but not used in calculation
// - Function defined inside component (re-created on every render)

// ### 4. ANTI-PATTERNS:
// - Array index used as React key instead of unique identifier
// - Unused `children` prop destructured
// - Missing proper error handling for undefined blockchain types
// - Inconsistent return values in filter logic

// ## ORIGINAL CODE (PROBLEMATIC):

/*
interface WalletBalance {
  currency: string;
  amount: number;
}
interface FormattedWalletBalance {
  currency: string;
  amount: number;
  formatted: string;
}

interface Props extends BoxProps {}
const WalletPage: React.FC<Props> = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  const getPriority = (blockchain: any): number => {
    switch (blockchain) {
      case "Osmosis":
        return 100;
      case "Ethereum":
        return 50;
      case "Arbitrum":
        return 30;
      case "Zilliqa":
        return 20;
      case "Neo":
        return 20;
      default:
        return -99;
    }
  };

  const sortedBalances = useMemo(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        if (lhsPriority > -99) {
          if (balance.amount <= 0) {
            return true;
          }
        }
        return false;
      })
      .sort((lhs: WalletBalance, rhs: WalletBalance) => {
        const leftPriority = getPriority(lhs.blockchain);
        const rightPriority = getPriority(rhs.blockchain);
        if (leftPriority > rightPriority) {
          return -1;
        } else if (rightPriority > leftPriority) {
          return 1;
        }
      });
  }, [balances, prices]);

  const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
    return {
      ...balance,
      formatted: balance.amount.toFixed(),
    };
  });

  const rows = sortedBalances.map(
    (balance: FormattedWalletBalance, index: number) => {
      const usdValue = prices[balance.currency] * balance.amount;
      return (
        <WalletRow
          className={classes.row}
          key={index}
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={balance.formatted}
        />
      );
    }
  );

  return <div {...rest}>{rows}</div>;
};
*/

// ## REFACTORED SOLUTION:

import React, { useMemo } from "react";

// Define proper blockchain type
type Blockchain = "Osmosis" | "Ethereum" | "Arbitrum" | "Zilliqa" | "Neo";

// Fix WalletBalance interface to include blockchain
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;
}

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

interface Props extends BoxProps {}

// Move getPriority outside component to avoid re-creation
const getPriority = (blockchain: Blockchain): number => {
  const priorities: Record<Blockchain, number> = {
    Osmosis: 100,
    Ethereum: 50,
    Arbitrum: 30,
    Zilliqa: 20,
    Neo: 20,
  };
  return priorities[blockchain] ?? -99;
};

// oxlint-disable-next-line no-unused-vars
const WalletPage: React.FC<Props> = (props: Props) => {
  const { ...rest } = props; // Remove unused children destructuring
  const balances = useWalletBalances();
  const prices = usePrices();

  const sortedBalances = useMemo(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        // Fix logic: filter OUT balances with priority -99 OR amount <= 0
        return balancePriority > -99 && balance.amount > 0;
      })
      .sort((lhs: WalletBalance, rhs: WalletBalance) => {
        const leftPriority = getPriority(lhs.blockchain);
        const rightPriority = getPriority(rhs.blockchain);
        // Fix: add return value for equal priorities
        return rightPriority - leftPriority; // Simplified comparison
      });
  }, [balances]); // Remove prices from dependencies as it's not used

  // Combine formatting and rendering for efficiency
  const rows = useMemo(() => {
    return sortedBalances.map((balance: WalletBalance) => {
      const formattedBalance: FormattedWalletBalance = {
        ...balance,
        formatted: balance.amount.toFixed(2), // Add precision for currency
      };

      const usdValue = prices[balance.currency] * balance.amount;

      return (
        <WalletRow
          className={classes.row}
          key={`${balance.blockchain}-${balance.currency}`} // Use meaningful key
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={formattedBalance.formatted}
        />
      );
    });
  }, [sortedBalances, prices]);

  return <div {...rest}>{rows}</div>;
};

// ## KEY IMPROVEMENTS:

// 1. **Type Safety**: Added proper blockchain type and fixed interface definitions
// 2. **Performance**: Removed dead code, optimized dependencies, moved function outside component
// 3. **Logic Fixes**: Corrected filter and sort logic, fixed variable references
// 4. **Best Practices**: Meaningful React keys, proper error handling, consistent naming
// 5. **Code Quality**: Simplified comparisons, added precision to formatting, combined operations
