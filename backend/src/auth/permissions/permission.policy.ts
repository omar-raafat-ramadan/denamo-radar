import { Policy } from '@nestjs/authorization';
import { AuthenticatedUser } from '../decorators/current-user.decorator.js';
import { Permission } from './permissions.constants.js';
import { PermissionsService } from './permissions.service.js';

// ------------------------------------------------------------
// Used on routes as:
//   @Can(PermissionPolicy, 'has', () => [Permission.USERS_READ] as const)
// Grants come from the database (role → permissions), see PermissionsService.
// ------------------------------------------------------------
@Policy()
export class PermissionPolicy {
  constructor(private readonly permissionsService: PermissionsService) {}

  async has(
    user: AuthenticatedUser | null,
    permission: Permission,
  ): Promise<boolean> {
    if (!user) return false;

    const granted = await this.permissionsService.getPermissionsForRole(
      user.role,
    );
    return granted.includes(permission);
  }
}
