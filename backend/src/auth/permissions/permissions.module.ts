import { Global, Module } from '@nestjs/common';
import { PermissionPolicy } from './permission.policy.js';
import { PermissionsRepository } from './permissions.repository.js';
import { PermissionsService } from './permissions.service.js';

// Global so PermissionPolicy and PermissionsService are available to every
// feature module's @Can() checks without importing this module explicitly.
@Global()
@Module({
  providers: [PermissionsRepository, PermissionsService, PermissionPolicy],
  exports: [PermissionsService, PermissionPolicy],
})
export class PermissionsModule {}
