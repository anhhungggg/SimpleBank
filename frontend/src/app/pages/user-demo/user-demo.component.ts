import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe, DecimalPipe, NgFor, NgIf } from '@angular/common';
import { Observable } from 'rxjs';
import { Account } from '../../core/models/account.model';
import { AccountsActions } from '../../store/accounts/accounts.actions';
import { selectAccounts, selectAccountsError, selectAccountsLoading } from '../../store/accounts/accounts.selectors';

@Component({
  selector: 'app-user-demo',
  standalone: true,
  imports: [NgFor, NgIf, AsyncPipe, DecimalPipe, RouterLink],
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ userName || 'Accounts' }}</h1>
        <p class="user-label">User ID</p>
        <p class="user-id">{{ userId }}</p>
      </header>

      <div *ngIf="loading$ | async" class="loading">Loading accounts…</div>
      <div *ngIf="error$ | async as err" class="error">{{ err }}</div>

      <div class="accounts-grid" *ngIf="!(loading$ | async)">
        <div class="account-card" *ngFor="let account of accounts$ | async">
          <div class="card-currency">{{ account.currency }}</div>
          <div class="card-iban">{{ account.accountNumber }}</div>
          <div class="card-balance">
            {{ account.balance | number:'1.2-2' }}
            <span class="currency-label">{{ account.currency }}</span>
          </div>
          <div class="card-actions">
            <a class="btn btn-primary" [routerLink]="['/accounts', account.id]">View Account</a>
            <a class="btn btn-secondary" [routerLink]="['/accounts', account.id]" fragment="transactions">
              View Transactions
            </a>
          </div>
        </div>

        <div *ngIf="(accounts$ | async)?.length === 0" class="empty">
          No accounts found for this user.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 32px; }
    .page-header h1 { margin: 0 0 8px; font-size: 1.75rem; }
    .user-label { margin: 0 0 2px; font-size: 0.75rem; font-weight: 600; color: #6c757d; text-transform: uppercase; letter-spacing: .05em; }
    .user-id { margin: 0; color: #6c757d; font-size: 0.875rem; font-family: monospace; word-break: break-all; }
    .accounts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .account-card {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 1px 3px rgba(0,0,0,.08);
    }
    .card-currency {
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: .1em;
      color: #4361ee;
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .card-iban {
      font-family: monospace;
      font-size: 0.85rem;
      color: #6c757d;
      margin-bottom: 16px;
      word-break: break-all;
    }
    .card-balance {
      font-size: 1.6rem;
      font-weight: 700;
      color: #1a1a2e;
      margin-bottom: 20px;
    }
    .currency-label { font-size: 1rem; font-weight: 400; color: #6c757d; margin-left: 4px; }
    .card-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .empty { color: #6c757d; padding: 32px; text-align: center; }
  `],
})
export class UserDemoComponent implements OnInit {
  accounts$: Observable<Account[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  userId = '';
  userName = '';

  constructor(private route: ActivatedRoute, private store: Store) {
    this.accounts$ = store.select(selectAccounts);
    this.loading$ = store.select(selectAccountsLoading);
    this.error$ = store.select(selectAccountsError);
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.userId = params['userId'];
      this.store.dispatch(AccountsActions.loadAccountsByUser({ userId: this.userId }));
    });

    this.accounts$.subscribe(accounts => {
      if (accounts.length > 0) this.userName = accounts[0].userName;
    });
  }
}
