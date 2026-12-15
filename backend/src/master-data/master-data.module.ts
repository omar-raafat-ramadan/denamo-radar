import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { GearModulesController } from './gear-modules/gear-modules.controller.js';
import { GearModulesRepository } from './gear-modules/gear-modules.repository.js';
import { GearModulesService } from './gear-modules/gear-modules.service.js';
import { MasterDataController } from './master-data.controller.js';
import { ReasonsController } from './reasons/reasons.controller.js';
import { ReasonsRepository } from './reasons/reasons.repository.js';
import { ReasonsService } from './reasons/reasons.service.js';

@Module({
  imports: [AuthModule],
  controllers: [
    MasterDataController,
    GearModulesController,
    ReasonsController,
  ],
  providers: [
    GearModulesRepository,
    GearModulesService,
    ReasonsRepository,
    ReasonsService,
  ],
  exports: [GearModulesService, ReasonsService],
})
export class MasterDataModule {}
