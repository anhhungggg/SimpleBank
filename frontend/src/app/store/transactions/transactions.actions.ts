import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Transaction } from '../../core/models/transaction.model';

export const TransactionsActions = createActionGroup({
  source: 'Transactions',
  events: {
    'Load Transactions': props<{ accountId: string; page: number }>(),
    'Load Transactions Success': props<{ transactions: Transaction[]; page: number; totalPages: number }>(),
    'Load Transactions Failure': props<{ error: string }>(),
    'Load More Transactions': props<{ accountId: string }>(),
    'Append Transactions Success': props<{ transactions: Transaction[]; page: number; totalPages: number }>(),
    'Load Transaction': props<{ id: number }>(),
    'Load Transaction Success': props<{ transaction: Transaction }>(),
    'Load Transaction Failure': props<{ error: string }>(),
    'Reset Transactions': emptyProps(),
  },
});
