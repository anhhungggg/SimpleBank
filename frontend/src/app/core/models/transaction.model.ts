export type TransactionType = 'CREDIT' | 'DEBIT';

export interface Transaction {
  id: number;
  accountId: string;
  accountNumber: string;
  type: TransactionType;
  amount: number;
  currency: string;
  description: string | null;
  timestamp: string;
  balanceAfter: number;
}
