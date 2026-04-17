import { FeedUiStore } from '@/stores/feedUiStore';
import { SessionStore } from '@/stores/sessionStore';

export class RootStore {
  readonly sessionStore = new SessionStore();
  readonly feedUiStore = new FeedUiStore();
}

export const rootStore = new RootStore();
