import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction } from '../models/transaction.model';
import { Page } from '../models/page.model';

@Injectable({ providedIn: 'root' })
export class TransactionApiService {
  private readonly base = '/api';

  constructor(private http: HttpClient) {}

  getTransactions(accountId: string, page: number, size = 20): Observable<Page<Transaction>> {
    return this.http.get<Page<Transaction>>(
      `${this.base}/accounts/${accountId}/transactions`,
      { params: { page: String(page), size: String(size) } }
    );
  }

  getTransaction(id: number): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.base}/transactions/${id}`);
  }

  exportPdf(id: number): Observable<Blob> {
    return this.http.get(`${this.base}/transactions/${id}/export`, { responseType: 'blob' });
  }
}
