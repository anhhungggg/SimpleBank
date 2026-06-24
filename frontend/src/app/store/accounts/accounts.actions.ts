import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Account } from '../../core/models/account.model';

export const AccountsActions = createActionGroup({
  source: 'Accounts',
  events: {
    'Load Accounts By User': props<{ userId: string }>(),
    'Load Accounts By User Success': props<{ accounts: Account[] }>(),
    'Load Accounts By User Failure': props<{ error: string }>(),
    'Load Account': props<{ accountId: string }>(),
    'Load Account Success': props<{ account: Account }>(),
    'Load Account Failure': props<{ error: string }>(),
    'Clear Selected': emptyProps(),
  },
});
