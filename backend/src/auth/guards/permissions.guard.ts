import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { AuthenticatedUser } from '../decorators/current-user.decorator.js';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator.js';
import {
  getPermissionsForRole,
  Permission,
} from '../permissions/permissions.constants.js';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly i18n: I18nService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ user?: AuthenticatedUser }>();

    if (!request.user) {
      throw new ForbiddenException(
        this.i18n.t('errors.insufficientPermissions', {
          lang: I18nContext.current()?.lang,
        }),
      );
    }

    const userPermissions = getPermissionsForRole(request.user.role);
    const hasAll = requiredPermissions.every((perm) =>
      userPermissions.includes(perm),
    );

    if (!hasAll) {
      throw new ForbiddenException(
        this.i18n.t('errors.insufficientPermissions', {
          lang: I18nContext.current()?.lang,
        }),
      );
    }

    return true;
  }
}
