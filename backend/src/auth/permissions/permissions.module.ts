import { Global, Module } from '@nestjs/common';
import { PermissionsRepository } from './permissions.repository.js';
import { PermissionsService } from './permissions.service.js';

// Global so PermissionsGuard can be used by any feature module without
// importing this module explicitly.
@Global()
@Module({
  providers: [PermissionsRepository, PermissionsService],
  exports: [PermissionsService],
})
export class PermissionsModule {}
