import { useSuspenseQuery } from '@tanstack/react-query';
import { fetchUsers } from '../api/users';
import type { User } from '../types/user';

export const useUsers = (delaySeconds: number) => {
  return useSuspenseQuery<User[]>({
    queryKey: ['users', delaySeconds],
    queryFn: () => fetchUsers(delaySeconds),
  });
};
