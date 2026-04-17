import { PropsWithChildren, ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { StoreProvider } from '@/core/providers/StoreProvider';

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: Infinity,
        retry: false,
      },
    },
  });

export const renderWithProviders = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
)=> {
  const queryClient = createTestQueryClient();

  const Wrapper = ({ children }: PropsWithChildren) => {
    return (
      <StoreProvider>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </StoreProvider>
    );
  };

  return {
    queryClient,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
};
