import { makeAutoObservable } from 'mobx';

import { env } from '@/shared/api/config/env';

export class SessionStore {
  authToken = env.authToken;

  constructor() {
    makeAutoObservable(this);
  }

  setAuthToken(token: string) {
    this.authToken = token;
  }
}
