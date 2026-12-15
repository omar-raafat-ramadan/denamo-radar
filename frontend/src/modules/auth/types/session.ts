import type { User } from './user';

export type AuthSession = {
    accessToken: string;
    user: User;
    expiresAt: string;
};
