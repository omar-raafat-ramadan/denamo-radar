import type { TokenType } from '../enums/TokenType';

export type AuthToken = {
    token: string;
    userId: string;
    type: TokenType;
    expiresAt: string;
    usedAt: string | null;
};
