import { useQuery } from '@tanstack/react-query';

import { getPostById } from '@/features/post-details/api/getPostById';

type UsePostDetailsQueryParams = {
  id: string;
  token: string;
};

export const usePostDetailsQuery = ({ id, token }: UsePostDetailsQueryParams) => {
  return useQuery({
    queryKey: ['post-details', id, token],
    queryFn: () => getPostById({ id, token }),
    enabled: Boolean(id),
  });
};
