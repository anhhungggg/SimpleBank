import { createSelector } from '@ngrx/store';
import { selectAccountsFeature } from './accounts.reducer';

export const selectAccounts = createSelector(selectAccountsFeature, s => s.accounts);
export const selectSelectedAccount = createSelector(selectAccountsFeature, s => s.selected);
export const selectAccountsLoading = createSelector(selectAccountsFeature, s => s.loading);
export const selectAccountsError = createSelector(selectAccountsFeature, s => s.error);
