import { createFeatureSelector, createReducer, on } from '@ngrx/store';
import { AccountsActions } from './accounts.actions';
import { Account } from '../../core/models/account.model';

export interface AccountsState {
  accounts: Account[];
  selected: Account | null;
  loading: boolean;
  error: string | null;
}

const initialState: AccountsState = {
  accounts: [],
  selected: null,
  loading: false,
  error: null,
};

export const accountsReducer = createReducer(
  initialState,
  on(AccountsActions.loadAccountsByUser, state => ({ ...state, loading: true, error: null })),
  on(AccountsActions.loadAccountsByUserSuccess, (state, { accounts }) => ({
    ...state, accounts, loading: false,
  })),
  on(AccountsActions.loadAccountsByUserFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),
  on(AccountsActions.loadAccount, state => ({ ...state, loading: true, error: null })),
  on(AccountsActions.loadAccountSuccess, (state, { account }) => ({
    ...state, selected: account, loading: false,
  })),
  on(AccountsActions.loadAccountFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),
  on(AccountsActions.clearSelected, state => ({ ...state, selected: null })),
);

export const selectAccountsFeature = createFeatureSelector<AccountsState>('accounts');
