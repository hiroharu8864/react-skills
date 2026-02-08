import type { User } from '../types/user';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const fetchUsers = async (delaySeconds: number): Promise<User[]> => {
  if (delaySeconds > 0) {
    await delay(delaySeconds * 1000);
  }

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
};
