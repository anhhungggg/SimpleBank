import { Routes } from '@angular/router';
import { UserDemoComponent } from './pages/user-demo/user-demo.component';
import { AccountOverviewComponent } from './pages/account-overview/account-overview.component';
import { TransactionOverviewComponent } from './pages/transaction-overview/transaction-overview.component';

export const routes: Routes = [
  { path: 'user-demo/:userId', component: UserDemoComponent },
  { path: 'accounts/:accountId', component: AccountOverviewComponent },
  { path: 'transactions/:transactionId', component: TransactionOverviewComponent },
  { path: '', redirectTo: 'user-demo/unknown', pathMatch: 'full' },
];
