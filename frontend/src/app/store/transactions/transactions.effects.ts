import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { EMPTY } from 'rxjs';
import { catchError, map, switchMap, withLatestFrom } from 'rxjs/operators';
import { of } from 'rxjs';
import { TransactionsActions } from './transactions.actions';
import { selectCurrentPage, selectTotalPages } from './transactions.selectors';
import { TransactionApiService } from '../../core/services/transaction.service';

@Injectable()
export class TransactionsEffects {
  loadTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.loadTransactions),
      switchMap(({ accountId, page }) =>
        this.transactionApi.getTransactions(accountId, page).pipe(
          map(data => TransactionsActions.loadTransactionsSuccess({
            transactions: data.content,
            page: data.number,
            totalPages: data.totalPages,
          })),
          catchError(err => of(TransactionsActions.loadTransactionsFailure({ error: err.message })))
        )
      )
    )
  );

  loadMoreTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.loadMoreTransactions),
      withLatestFrom(
        this.store.select(selectCurrentPage),
        this.store.select(selectTotalPages),
      ),
      switchMap(([{ accountId }, currentPage, totalPages]) => {
        const nextPage = currentPage + 1;
        if (nextPage >= totalPages) return EMPTY;
        return this.transactionApi.getTransactions(accountId, nextPage).pipe(
          map(data => TransactionsActions.appendTransactionsSuccess({
            transactions: data.content,
            page: data.number,
            totalPages: data.totalPages,
          })),
          catchError(err => of(TransactionsActions.loadTransactionsFailure({ error: err.message })))
        );
      })
    )
  );

  loadTransaction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.loadTransaction),
      switchMap(({ id }) =>
        this.transactionApi.getTransaction(id).pipe(
          map(transaction => TransactionsActions.loadTransactionSuccess({ transaction })),
          catchError(err => of(TransactionsActions.loadTransactionFailure({ error: err.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private store: Store,
    private transactionApi: TransactionApiService,
  ) {}
}
