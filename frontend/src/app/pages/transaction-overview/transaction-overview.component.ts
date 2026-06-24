import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe, DatePipe, DecimalPipe, NgIf } from '@angular/common';
import { Observable } from 'rxjs';
import { Transaction } from '../../core/models/transaction.model';
import { TransactionsActions } from '../../store/transactions/transactions.actions';
import { selectSelectedTransaction, selectTransactionLoading } from '../../store/transactions/transactions.selectors';
import { TransactionApiService } from '../../core/services/transaction.service';

@Component({
  selector: 'app-transaction-overview',
  standalone: true,
  imports: [NgIf, AsyncPipe, DatePipe, DecimalPipe, RouterLink],
  template: `
    <div class="page">
      <a class="back-link" (click)="goBack()">← Back</a>

      <div *ngIf="loading$ | async" class="loading">Loading transaction…</div>

      <ng-container *ngIf="transaction$ | async as tx">
        <header class="tx-header">
          <div class="tx-id">Transaction #{{ tx.id }}</div>
          <div class="tx-amount" [class.credit]="tx.type === 'CREDIT'" [class.debit]="tx.type === 'DEBIT'">
            {{ tx.type === 'CREDIT' ? '+' : '-' }}{{ tx.amount | number:'1.2-4' }} {{ tx.currency }}
          </div>
          <span class="badge" [class.badge-credit]="tx.type === 'CREDIT'" [class.badge-debit]="tx.type === 'DEBIT'">
            {{ tx.type }}
          </span>
        </header>

        <div class="detail-card">
          <div class="detail-row">
            <span class="label">Account IBAN</span>
            <span class="value mono">{{ tx.accountNumber }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Description</span>
            <span class="value">{{ tx.description || '—' }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Date &amp; Time</span>
            <span class="value">{{ tx.timestamp | date:'dd MMM yyyy, HH:mm:ss ZZZZZ' }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Balance After</span>
            <span class="value">{{ tx.balanceAfter | number:'1.2-4' }} {{ tx.currency }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Currency</span>
            <span class="value">{{ tx.currency }}</span>
          </div>
        </div>

        <div class="actions">
          <button class="btn btn-primary" (click)="exportPdf(tx.id)" [disabled]="exporting">
            {{ exporting ? 'Generating PDF…' : 'Export PDF' }}
          </button>
          <a class="btn btn-secondary" [routerLink]="['/accounts', tx.accountId]">
            View Account
          </a>
        </div>
      </ng-container>
    </div>
  `,
  styles: [`
    .back-link { color: #4361ee; font-size: 0.875rem; cursor: pointer; display: inline-block; margin-bottom: 20px; }
    .tx-header { margin-bottom: 24px; }
    .tx-id { font-size: 0.875rem; color: #6c757d; margin-bottom: 4px; }
    .tx-amount { font-size: 2.5rem; font-weight: 700; margin-bottom: 8px; }
    .tx-amount.credit { color: #065f46; }
    .tx-amount.debit { color: #991b1b; }
    .detail-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,.08);
      margin-bottom: 24px;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      padding: 16px 24px;
      border-bottom: 1px solid #f0f2f5;
      font-size: 0.9rem;
    }
    .detail-row:last-child { border-bottom: none; }
    .label { color: #6c757d; }
    .value { font-weight: 500; text-align: right; max-width: 60%; word-break: break-all; }
    .mono { font-family: monospace; }
    .actions { display: flex; gap: 12px; }
    button:disabled { opacity: .6; cursor: not-allowed; }
  `],
})
export class TransactionOverviewComponent implements OnInit {
  transaction$: Observable<Transaction | null>;
  loading$: Observable<boolean>;
  exporting = false;

  constructor(
    private route: ActivatedRoute,
    private store: Store,
    private transactionApi: TransactionApiService,
  ) {
    this.transaction$ = store.select(selectSelectedTransaction);
    this.loading$ = store.select(selectTransactionLoading);
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['transactionId']);
    this.store.dispatch(TransactionsActions.loadTransaction({ id }));
  }

  goBack(): void {
    history.back();
  }

  exportPdf(id: number): void {
    this.exporting = true;
    this.transactionApi.exportPdf(id).subscribe({
      next: blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transaction-${id}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
        this.exporting = false;
      },
      error: () => { this.exporting = false; },
    });
  }
}
