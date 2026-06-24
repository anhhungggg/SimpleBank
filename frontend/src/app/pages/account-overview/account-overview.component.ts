import {
  AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe, DatePipe, DecimalPipe, NgFor, NgIf } from '@angular/common';
import { Observable } from 'rxjs';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Account } from '../../core/models/account.model';
import { Transaction } from '../../core/models/transaction.model';
import { AccountsActions } from '../../store/accounts/accounts.actions';
import { TransactionsActions } from '../../store/transactions/transactions.actions';
import { selectSelectedAccount } from '../../store/accounts/accounts.selectors';
import {
  selectTransactions, selectTransactionsLoading, selectTransactionsLoadingMore, selectHasMore,
} from '../../store/transactions/transactions.selectors';

@Component({
  selector: 'app-account-overview',
  standalone: true,
  imports: [NgFor, NgIf, AsyncPipe, DatePipe, DecimalPipe, RouterLink, BaseChartDirective],
  template: `
    <div class="page">
      <a class="back-link" (click)="navigateBack()">← Back</a>

      <ng-container *ngIf="account$ | async as account">
        <header class="account-header">
          <div class="account-currency">{{ account.currency }}</div>
          <h1>{{ account.accountNumber }}</h1>
          <div class="account-balance">
            {{ account.balance | number:'1.2-2' }}
            <span class="currency-label">{{ account.currency }}</span>
          </div>
          <div class="account-owner">{{ account.userName }}</div>
        </header>

        <section class="chart-section" *ngIf="(transactions$ | async)?.length">
          <h2>Balance History</h2>
          <div class="chart-wrapper">
            <canvas baseChart [data]="chartData" [options]="chartOptions" type="line"></canvas>
          </div>
        </section>
      </ng-container>

      <section id="transactions" class="transactions-section">
        <h2>Transactions</h2>

        <div *ngIf="loading$ | async" class="loading">Loading transactions…</div>

        <div class="tx-table-wrapper" *ngIf="!(loading$ | async)">
          <table class="tx-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Description</th>
                <th class="right">Amount</th>
                <th class="right">Balance After</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let tx of transactions$ | async">
                <td>{{ tx.timestamp | date:'dd MMM yyyy HH:mm' }}</td>
                <td>
                  <span class="badge" [class.badge-credit]="tx.type === 'CREDIT'"
                                      [class.badge-debit]="tx.type === 'DEBIT'">
                    {{ tx.type }}
                  </span>
                </td>
                <td>{{ tx.description || '—' }}</td>
                <td class="right amount" [class.credit]="tx.type === 'CREDIT'" [class.debit]="tx.type === 'DEBIT'">
                  {{ tx.type === 'CREDIT' ? '+' : '-' }}{{ tx.amount | number:'1.2-2' }} {{ tx.currency }}
                </td>
                <td class="right">{{ tx.balanceAfter | number:'1.2-2' }}</td>
                <td>
                  <a class="detail-link" [routerLink]="['/transactions', tx.id]">Details →</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- sentinel lives outside *ngIf so it is always in the DOM -->
        <div #scrollSentinel class="sentinel"></div>
        <div *ngIf="loadingMore$ | async" class="loading-more">Loading more…</div>
        <div *ngIf="!(hasMore$ | async) && (transactions$ | async)?.length && !(loading$ | async)" class="no-more">
          All transactions loaded
        </div>
      </section>
    </div>
  `,
  styles: [`
    .back-link { color: #4361ee; font-size: 0.875rem; display: inline-block; margin-bottom: 20px; }
    .account-header { margin-bottom: 32px; }
    .account-currency {
      font-size: 0.75rem; font-weight: 700; letter-spacing: .1em;
      color: #4361ee; text-transform: uppercase; margin-bottom: 4px;
    }
    .account-header h1 { margin: 0 0 8px; font-family: monospace; font-size: 1.1rem; }
    .account-balance { font-size: 2rem; font-weight: 700; }
    .currency-label { font-size: 1rem; font-weight: 400; color: #6c757d; margin-left: 6px; }
    .account-owner { color: #6c757d; font-size: 0.875rem; margin-top: 4px; }

    .chart-section { background: #fff; border-radius: 12px; padding: 24px; margin-bottom: 32px; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
    .chart-section h2 { margin: 0 0 16px; font-size: 1rem; color: #6c757d; }
    .chart-wrapper { height: 220px; position: relative; }

    .transactions-section h2 { font-size: 1.25rem; margin-bottom: 16px; }
    .tx-table-wrapper { background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
    .tx-table { width: 100%; border-collapse: collapse; }
    .tx-table th { background: #f8f9fa; padding: 12px 16px; text-align: left; font-size: 0.75rem; font-weight: 600; color: #6c757d; border-bottom: 1px solid #e9ecef; }
    .tx-table td { padding: 12px 16px; border-bottom: 1px solid #f0f2f5; font-size: 0.875rem; }
    .tx-table tr:last-child td { border-bottom: none; }
    .right { text-align: right; }
    .amount.credit { color: #065f46; }
    .amount.debit { color: #991b1b; }
    .detail-link { color: #4361ee; font-size: 0.8rem; white-space: nowrap; }
    .sentinel { height: 1px; }
    .loading-more, .no-more { text-align: center; padding: 16px; color: #6c757d; font-size: 0.875rem; }
  `],
})
export class AccountOverviewComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('scrollSentinel') sentinelRef!: ElementRef;

  account$: Observable<Account | null>;
  transactions$: Observable<Transaction[]>;
  loading$: Observable<boolean>;
  loadingMore$: Observable<boolean>;
  hasMore$: Observable<boolean>;

  accountId = '';
  userId = '';
  private isLoadingMore = false;
  private hasMore = false;
  private observer?: IntersectionObserver;

  chartData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { maxTicksLimit: 6, font: { size: 11 } } },
      y: { ticks: { font: { size: 11 } } },
    },
  };

  constructor(private route: ActivatedRoute, private router: Router, private store: Store) {
    this.account$ = store.select(selectSelectedAccount);
    this.transactions$ = store.select(selectTransactions);
    this.loading$ = store.select(selectTransactionsLoading);
    this.loadingMore$ = store.select(selectTransactionsLoadingMore);
    this.hasMore$ = store.select(selectHasMore);
  }

  ngOnInit(): void {
    this.accountId = this.route.snapshot.params['accountId'];
    this.store.dispatch(AccountsActions.loadAccount({ accountId: this.accountId }));
    this.store.dispatch(TransactionsActions.loadTransactions({ accountId: this.accountId, page: 0 }));

    this.account$.subscribe(account => {
      if (account) this.userId = account.userId;
    });

    this.loadingMore$.subscribe(v => this.isLoadingMore = v);
    this.hasMore$.subscribe(v => this.hasMore = v);

    this.transactions$.subscribe(txs => {
      const sorted = [...txs].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      );
      this.chartData = {
        labels: sorted.map(t => new Date(t.timestamp).toLocaleDateString()),
        datasets: [{
          data: sorted.map(t => t.balanceAfter),
          fill: false,
          borderColor: '#4361ee',
          backgroundColor: 'rgba(67,97,238,.1)',
          tension: 0.3,
          pointRadius: 3,
        }],
      };
    });
  }

  navigateBack(): void {
    this.router.navigate(['/user-demo', this.userId]);
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !this.isLoadingMore && this.hasMore) {
        this.store.dispatch(TransactionsActions.loadMoreTransactions({ accountId: this.accountId }));
      }
    }, { threshold: 0.1 });

    if (this.sentinelRef?.nativeElement) {
      this.observer.observe(this.sentinelRef.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.store.dispatch(TransactionsActions.resetTransactions());
  }
}
