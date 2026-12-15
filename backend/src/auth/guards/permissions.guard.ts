import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { I18nService } from 'nestjs-i18n';
import { AuthenticatedUser } from '../decorators/current-user.decorator.js';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator.js';
import { Permission } from '../permissions/permissions.constants.js';
import { PermissionsService } from '../permissions/permissions.service.js';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly i18n: I18nService,
    private readonly permissionsService: PermissionsService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermissions || requiredPermissions.length === 0) return true;

    const request = context
      .switchToHttp()
      .getRequest<{ user?: AuthenticatedUser }>();

    if (!request.user) {
      throw new ForbiddenException(
        this.i18n.t('errors.insufficientPermissions'),
      );
    }

    const userPermissions = await this.permissionsService.getPermissionsForRole(
      request.user.role,
    );
    const hasAll = requiredPermissions.every((perm) =>
      userPermissions.includes(perm),
    );

    if (!hasAll) {
      throw new ForbiddenException(
        this.i18n.t('errors.insufficientPermissions'),
      );
    }

    return true;
  }
}
