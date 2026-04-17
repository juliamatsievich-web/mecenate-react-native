import { PropsWithChildren, createContext, useContext } from 'react';

import { rootStore, RootStore } from '@/stores/rootStore';

const StoreContext = createContext<RootStore>(rootStore);

export const StoreProvider = ({ children }: PropsWithChildren) => {
  return <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>;
};

export const useRootStore = () => useContext(StoreContext);
