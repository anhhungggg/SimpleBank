import { createSelector } from '@ngrx/store';
import { selectTransactionsFeature } from './transactions.reducer';

export const selectTransactions = createSelector(selectTransactionsFeature, s => s.items);
export const selectCurrentPage = createSelector(selectTransactionsFeature, s => s.currentPage);
export const selectTotalPages = createSelector(selectTransactionsFeature, s => s.totalPages);
export const selectHasMore = createSelector(selectTransactionsFeature, s => s.hasMore);
export const selectTransactionsLoading = createSelector(selectTransactionsFeature, s => s.loading);
export const selectTransactionsLoadingMore = createSelector(selectTransactionsFeature, s => s.loadingMore);
export const selectSelectedTransaction = createSelector(selectTransactionsFeature, s => s.selected);
export const selectTransactionLoading = createSelector(selectTransactionsFeature, s => s.selectedLoading);
