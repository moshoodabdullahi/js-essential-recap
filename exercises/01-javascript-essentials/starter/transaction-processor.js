/**
 * Transaction Processor - Starter Template
 *
 * TODO: Implement the functions below using modern JavaScript features:
 * - Array methods (map, filter, reduce)
 * - Destructuring
 * - Template literals
 * - Async/await
 * - Optional chaining and nullish coalescing
 */

// Sample data for testing
export const sampleTransactions = [
  {
    id: 1,
    type: "airtime",
    amount: 500,
    status: "completed",
    date: "2025-01-01",
  },
  { id: 2, type: "data", amount: 1000, status: "pending", date: "2025-01-02" },
  {
    id: 3,
    type: "electricity",
    amount: 5000,
    status: "completed",
    date: "2025-01-02",
  },
  { id: 4, type: "airtime", amount: 200, status: "failed", date: "2025-01-03" },
  {
    id: 5,
    type: "cable",
    amount: 3500,
    status: "completed",
    date: "2025-01-03",
  },
];

/**
 * TODO: Get total amount of completed transactions
 *
 * Use filter() to get only completed transactions,
 * then reduce() to sum their amounts.
 *
 * Expected: getTotalCompleted(sampleTransactions) => 9000
 */
export const getTotalCompleted = (transactions) => {
  // Your code here
  throw new Error("Not implemented");
};

/**
 * TODO: Group transactions by type
 *
 * Use reduce() to group transactions into an object
 * where keys are transaction types and values are arrays.
 *
 * Expected: { airtime: [...], data: [...], electricity: [...], cable: [...] }
 */
export const groupByType = (transactions) => {
  // Your code here
  throw new Error("Not implemented");
};

/**
 * TODO: Get summary statistics
 *
 * Return an object with:
 * - total: number of transactions
 * - completed: count of completed
 * - pending: count of pending
 * - failed: count of failed
 * - totalAmount: sum of all amounts
 */
export const getStats = (transactions) => {
  // Your code here
  throw new Error("Not implemented");
};

/**
 * TODO: Format transaction for display
 *
 * Use template literals to format as:
 * "Airtime - ₦500 (Completed)"
 *
 * Capitalize the type and status.
 */
export const formatTransaction = (tx) => {
  // Your code here
  throw new Error("Not implemented");
};

/**
 * TODO: Async function to simulate fetching and processing
 *
 * 1. Simulate API delay with: await new Promise(resolve => setTimeout(resolve, 100))
 * 2. Return an object with: { user, transactions, stats }
 */
export const processTransactions = async (userId) => {
  // Your code here
  throw new Error("Not implemented");
};

/**
 * TODO: Find transaction by ID
 *
 * Use the find() array method.
 */
export const findTransaction = (transactions, id) => {
  // Your code here
  throw new Error("Not implemented");
};

/**
 * TODO: Get transaction provider safely
 *
 * Use optional chaining (?.) and nullish coalescing (??)
 * to safely access tx.metadata.provider, defaulting to 'Unknown Provider'
 */
export const getTransactionProvider = (tx) => {
  // Your code here
  throw new Error("Not implemented");
};
