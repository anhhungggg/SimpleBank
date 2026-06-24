import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Account } from '../models/account.model';

@Injectable({ providedIn: 'root' })
export class AccountApiService {
  private readonly base = '/api';

  constructor(private http: HttpClient) {}

  getAccountsByUser(userId: string): Observable<Account[]> {
    return this.http.get<Account[]>(`${this.base}/users/${userId}/accounts`);
  }

  getAccount(accountId: string): Observable<Account> {
    return this.http.get<Account>(`${this.base}/accounts/${accountId}`);
  }
}
