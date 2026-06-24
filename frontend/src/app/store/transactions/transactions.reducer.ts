import { createFeatureSelector, createReducer, on } from '@ngrx/store';
import { TransactionsActions } from './transactions.actions';
import { Transaction } from '../../core/models/transaction.model';

export interface TransactionsState {
  items: Transaction[];
  currentPage: number;
  totalPages: number;
  hasMore: boolean;
  loading: boolean;
  loadingMore: boolean;
  selected: Transaction | null;
  selectedLoading: boolean;
  error: string | null;
}

const initialState: TransactionsState = {
  items: [],
  currentPage: 0,
  totalPages: 0,
  hasMore: false,
  loading: false,
  loadingMore: false,
  selected: null,
  selectedLoading: false,
  error: null,
};

export const transactionsReducer = createReducer(
  initialState,
  on(TransactionsActions.loadTransactions, state => ({
    ...state, loading: true, error: null, items: [],
  })),
  on(TransactionsActions.loadTransactionsSuccess, (state, { transactions, page, totalPages }) => ({
    ...state,
    items: transactions,
    currentPage: page,
    totalPages,
    hasMore: page + 1 < totalPages,
    loading: false,
  })),
  on(TransactionsActions.loadTransactionsFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),
  on(TransactionsActions.loadMoreTransactions, state => ({
    ...state, loadingMore: true,
  })),
  on(TransactionsActions.appendTransactionsSuccess, (state, { transactions, page, totalPages }) => ({
    ...state,
    items: [...state.items, ...transactions],
    currentPage: page,
    totalPages,
    hasMore: page + 1 < totalPages,
    loadingMore: false,
  })),
  on(TransactionsActions.loadTransaction, state => ({
    ...state, selectedLoading: true, selected: null, error: null,
  })),
  on(TransactionsActions.loadTransactionSuccess, (state, { transaction }) => ({
    ...state, selected: transaction, selectedLoading: false,
  })),
  on(TransactionsActions.loadTransactionFailure, (state, { error }) => ({
    ...state, selectedLoading: false, error,
  })),
  on(TransactionsActions.resetTransactions, () => initialState),
);

export const selectTransactionsFeature = createFeatureSelector<TransactionsState>('transactions');
