import { Can, Policy } from '@nestjs/authorization';
import { AuthenticatedUser } from '../decorators/current-user.decorator.js';
import { Permission } from './permissions.constants.js';
import { PermissionsService } from './permissions.service.js';

// ------------------------------------------------------------
// MARK: Permission Policy
// ------------------------------------------------------------
@Policy()
export class PermissionPolicy {
  constructor(private readonly permissionsService: PermissionsService) {}

  // ------------------------------------------------------------
  // MARK: Has Permission Ability
  // ------------------------------------------------------------
  async has(
    user: AuthenticatedUser | null,
    permission: Permission,
  ): Promise<boolean> {
    if (!user) return false;

    const granted =
      typeof this.permissionsService.getPermissionsForUser === 'function'
        ? await this.permissionsService.getPermissionsForUser(
            user.id,
            user.role,
          )
        : await this.permissionsService.getPermissionsForRole(user.role);
    return granted.includes(permission);
  }
}

// ------------------------------------------------------------
// MARK: Route Permission Decorator
// ------------------------------------------------------------
export const RequirePermission = (permission: Permission) =>
  Can(PermissionPolicy, 'has', () => [permission] as const);
