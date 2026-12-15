import { createMutationHook } from './createMutationHook';

export const useDelete = createMutationHook({ method: 'delete' });
