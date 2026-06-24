import { AccountsState } from './accounts/accounts.reducer';
import { TransactionsState } from './transactions/transactions.reducer';

export interface AppState {
  accounts: AccountsState;
  transactions: TransactionsState;
}
