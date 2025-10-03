const sum_to_n_a = function (n) {
  // Implementation 1: Using arithmetic formula
  return (n * (n + 1)) / 2;
};

const sum_to_n_b = function (n) {
  // Implementation 2: Using iterative approach with for loop
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

const sum_to_n_c = function (n) {
  // Implementation 3: Using recursive approach
  if (n <= 1) {
    return n;
  }
  return n + sum_to_n_c(n - 1);
};
