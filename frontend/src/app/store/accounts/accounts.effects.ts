import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AccountsActions } from './accounts.actions';
import { AccountApiService } from '../../core/services/account.service';

@Injectable()
export class AccountsEffects {
  loadAccountsByUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountsActions.loadAccountsByUser),
      switchMap(({ userId }) =>
        this.accountApi.getAccountsByUser(userId).pipe(
          map(accounts => AccountsActions.loadAccountsByUserSuccess({ accounts })),
          catchError(err => of(AccountsActions.loadAccountsByUserFailure({ error: err.message })))
        )
      )
    )
  );

  loadAccount$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountsActions.loadAccount),
      switchMap(({ accountId }) =>
        this.accountApi.getAccount(accountId).pipe(
          map(account => AccountsActions.loadAccountSuccess({ account })),
          catchError(err => of(AccountsActions.loadAccountFailure({ error: err.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private accountApi: AccountApiService,
  ) {}
}
