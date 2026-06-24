import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHttpClient } from '@angular/common/http';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { routes } from './app.routes';
import { accountsReducer } from './store/accounts/accounts.reducer';
import { transactionsReducer } from './store/transactions/transactions.reducer';
import { AccountsEffects } from './store/accounts/accounts.effects';
import { TransactionsEffects } from './store/transactions/transactions.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideStore({ accounts: accountsReducer, transactions: transactionsReducer }),
    provideEffects([AccountsEffects, TransactionsEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: false }),
    provideCharts(withDefaultRegisterables()),
  ],
};
