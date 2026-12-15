import { mockUsers } from '../constants/mockUsers';
import type { User } from '../types/User';

// In-memory users until the API exists. Resets on reload.
const users: User[] = mockUsers.map((user) => ({ ...user }));

export function getMockUsers(): User[] {
    return users.map((user) => ({ ...user }));
}

export function findMockUser(id: string): User | undefined {
    const user = users.find((item) => item.id === id);
    return user ? { ...user } : undefined;
}

export function replaceMockUser(user: User): void {
    const index = users.findIndex((item) => item.id === user.id);
    if (index >= 0) users[index] = { ...user };
}
