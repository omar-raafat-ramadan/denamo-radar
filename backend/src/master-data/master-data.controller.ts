import { Controller, Get, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RequirePermissions } from '../auth/decorators/permissions.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { PermissionsGuard } from '../auth/guards/permissions.guard.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import {
  AFFECTED_DEPARTMENT_OPTIONS,
  BUSINESS_IMPACT_OPTIONS,
  REASON_TYPE_METADATA,
  TECHNICAL_SEVERITY_OPTIONS,
} from './master-data.constants.js';

@ApiTags('Master Data')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('master-data')
export class MasterDataController {
  @Get('business-impacts')
  @RequirePermissions(Permission.MASTER_DATA_READ)
  @ApiOperation({
    summary:
      'List available Business Impact and Technical Severity options (US-013)',
  })
  @ApiResponse({
    status: 200,
    description: 'Business impact and technical severity options',
  })
  getBusinessImpacts() {
    return {
      businessImpacts: BUSINESS_IMPACT_OPTIONS,
      technicalSeverities: TECHNICAL_SEVERITY_OPTIONS,
    };
  }

  @Get('affected-departments')
  @RequirePermissions(Permission.MASTER_DATA_READ)
  @ApiOperation({
    summary:
      'List available Affected Departments options for feature requests (US-014)',
  })
  @ApiResponse({
    status: 200,
    description: 'Affected department options for feature request forms',
  })
  getAffectedDepartments() {
    return AFFECTED_DEPARTMENT_OPTIONS;
  }

  @Get('reason-types')
  @RequirePermissions(Permission.MASTER_DATA_READ)
  @ApiOperation({
    summary: 'List decision reason types and their owners (US-012)',
  })
  @ApiResponse({ status: 200, description: 'Reason type metadata' })
  getReasonTypes() {
    return REASON_TYPE_METADATA;
  }
}
