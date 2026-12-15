import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthorizationGuard } from '@nestjs/authorization';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RequirePermission } from '../auth/permissions/permission.policy.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import {
  AFFECTED_DEPARTMENT_OPTIONS,
  BUSINESS_IMPACT_OPTIONS,
  REASON_TYPE_METADATA,
  TECHNICAL_SEVERITY_OPTIONS,
} from './master-data.constants.js';

@ApiTags('Master Data')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AuthorizationGuard)
@Controller('master-data')
export class MasterDataController {
  // ------------------------------------------------------------
  // MARK: List Business Impacts & Technical Severities
  // ------------------------------------------------------------
  @Get('business-impacts')
  @RequirePermission(Permission.MASTER_DATA_READ)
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

  // ------------------------------------------------------------
  // MARK: List Affected Departments
  // ------------------------------------------------------------
  @Get('affected-departments')
  @RequirePermission(Permission.MASTER_DATA_READ)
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

  // ------------------------------------------------------------
  // MARK: List Reason Types
  // ------------------------------------------------------------
  @Get('reason-types')
  @RequirePermission(Permission.MASTER_DATA_READ)
  @ApiOperation({
    summary: 'List decision reason types and their owners (US-012)',
  })
  @ApiResponse({ status: 200, description: 'Reason type metadata' })
  getReasonTypes() {
    return REASON_TYPE_METADATA;
  }
}
