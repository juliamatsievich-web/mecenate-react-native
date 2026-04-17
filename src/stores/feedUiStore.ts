import { makeAutoObservable } from 'mobx';

import { env } from '@/shared/api/config/env';

export type FeedTierFilter = 'all' | 'free' | 'paid';

export class FeedUiStore {
  simulateError = env.simulateFeedError;
  tierFilter: FeedTierFilter = 'all';

  constructor() {
    makeAutoObservable(this);
  }

  setSimulateError(nextValue: boolean) {
    this.simulateError = nextValue;
  }

  setTierFilter(nextValue: FeedTierFilter) {
    this.tierFilter = nextValue;
  }
}
