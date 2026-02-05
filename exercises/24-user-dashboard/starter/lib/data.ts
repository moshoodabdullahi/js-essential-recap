/**
 * Mock data fetching functions
 * These simulate fetching data from a database
 * In a real application, these would query Supabase or another database
 */

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
}

export interface Stats {
  totalTransactions: number;
  thisMonthSpent: number;
  monthlyChange: number;
  totalSavings: number;
}

export interface Transaction {
  id: string;
  type: "airtime" | "data" | "electricity" | "cable";
  amount: number;
  status: "pending" | "completed" | "failed";
  createdAt: string;
}

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Get the current user
 */
export async function getUser(): Promise<User> {
  await delay(100);
  return {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    phone: "08012345678",
  };
}

/**
 * Get the user's wallet
 */
export async function getWallet(): Promise<Wallet> {
  await delay(200);
  return {
    id: "wallet-1",
    userId: "user-1",
    balance: 25000,
  };
}

/**
 * Get dashboard statistics
 */
export async function getStats(): Promise<Stats> {
  await delay(300);
  return {
    totalTransactions: 42,
    thisMonthSpent: 15500,
    monthlyChange: -8,
    totalSavings: 2350,
  };
}

/**
 * Get recent transactions
 */
export async function getRecentTransactions(
  limit: number = 5
): Promise<Transaction[]> {
  await delay(250);
  const transactions: Transaction[] = [
    {
      id: "tx-1",
      type: "airtime",
      amount: 500,
      status: "completed",
      createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    },
    {
      id: "tx-2",
      type: "data",
      amount: 1500,
      status: "completed",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    },
    {
      id: "tx-3",
      type: "electricity",
      amount: 5000,
      status: "completed",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    },
    {
      id: "tx-4",
      type: "cable",
      amount: 3500,
      status: "pending",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    },
    {
      id: "tx-5",
      type: "airtime",
      amount: 1000,
      status: "failed",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    },
  ];
  return transactions.slice(0, limit);
}
