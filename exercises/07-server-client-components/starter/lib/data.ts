/**
 * Mock Data Layer - Simulates Server-Side Data Access
 *
 * In a real Next.js app, these functions would query a database.
 * They are async to simulate network requests.
 *
 * NOTE: These functions should ONLY be called from Server Components
 * or Server Actions, never directly from Client Components.
 */

// Types for our data
export interface Transaction {
  id: string;
  type: "airtime" | "data" | "electricity" | "cable";
  amount: number;
  status: "completed" | "pending" | "failed";
  description: string;
  createdAt: string;
}

export interface Wallet {
  id: string;
  balance: number;
  currency: string;
}

export interface DashboardStatsData {
  totalTransactions: number;
  completedTransactions: number;
  totalSpent: number;
  favoriteService: string;
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  href: string;
}

// Mock data
const mockTransactions: Transaction[] = [
  {
    id: "tx_001",
    type: "airtime",
    amount: 500,
    status: "completed",
    description: "MTN Airtime",
    createdAt: "2025-01-25T10:30:00Z",
  },
  {
    id: "tx_002",
    type: "data",
    amount: 1500,
    status: "completed",
    description: "Airtel 2GB Data",
    createdAt: "2025-01-24T14:20:00Z",
  },
  {
    id: "tx_003",
    type: "electricity",
    amount: 5000,
    status: "pending",
    description: "IKEDC Prepaid",
    createdAt: "2025-01-24T09:15:00Z",
  },
  {
    id: "tx_004",
    type: "cable",
    amount: 3500,
    status: "completed",
    description: "DSTV Compact",
    createdAt: "2025-01-23T16:45:00Z",
  },
  {
    id: "tx_005",
    type: "airtime",
    amount: 200,
    status: "failed",
    description: "Glo Airtime",
    createdAt: "2025-01-23T11:00:00Z",
  },
];

const mockWallet: Wallet = {
  id: "wallet_001",
  balance: 25750,
  currency: "NGN",
};

const mockServices: Service[] = [
  { id: "airtime", name: "Airtime", icon: "phone", href: "/services/airtime" },
  { id: "data", name: "Data", icon: "wifi", href: "/services/data" },
  {
    id: "electricity",
    name: "Electricity",
    icon: "zap",
    href: "/services/electricity",
  },
  { id: "cable", name: "Cable TV", icon: "tv", href: "/services/cable" },
];

/**
 * Simulates fetching wallet data from the database
 * Only call from Server Components!
 */
export async function getWallet(): Promise<Wallet> {
  // Simulate database query delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return mockWallet;
}

/**
 * Simulates fetching recent transactions from the database
 * Only call from Server Components!
 *
 * @param filter - Optional filter for transaction type
 */
export async function getTransactions(
  filter?: Transaction["type"]
): Promise<Transaction[]> {
  // Simulate database query delay
  await new Promise((resolve) => setTimeout(resolve, 150));

  if (filter) {
    return mockTransactions.filter((tx) => tx.type === filter);
  }
  return mockTransactions;
}

/**
 * Simulates fetching dashboard statistics from the database
 * Only call from Server Components!
 */
export async function getDashboardStats(): Promise<DashboardStatsData> {
  // Simulate database query delay
  await new Promise((resolve) => setTimeout(resolve, 200));

  const completed = mockTransactions.filter(
    (tx) => tx.status === "completed"
  ).length;
  const totalSpent = mockTransactions
    .filter((tx) => tx.status === "completed")
    .reduce((sum, tx) => sum + tx.amount, 0);

  // Count transactions by type to find favorite
  const typeCounts = mockTransactions.reduce(
    (acc, tx) => {
      acc[tx.type] = (acc[tx.type] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const favoriteService = Object.entries(typeCounts).sort(
    ([, a], [, b]) => b - a
  )[0][0];

  return {
    totalTransactions: mockTransactions.length,
    completedTransactions: completed,
    totalSpent,
    favoriteService:
      favoriteService.charAt(0).toUpperCase() + favoriteService.slice(1),
  };
}

/**
 * Returns available services for quick actions
 */
export function getServices(): Service[] {
  return mockServices;
}

/**
 * Utility function to format currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);
}

/**
 * Utility function to format date
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-NG", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
