import { createReadStream } from 'node:fs';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Res,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthorizationGuard, Can } from '@nestjs/authorization';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Response } from 'express';
import {
  type AuthenticatedUser,
  CurrentUser,
} from '../auth/decorators/current-user.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RequirePermission } from '../auth/permissions/permission.policy.js';
import { Permission } from '../auth/permissions/permissions.constants.js';
import { ApproveReleaseDto } from './dto/approve-release.dto.js';
import { CloseRequestDto } from './dto/close-request.dto.js';
import { CompleteDevelopmentDto } from './dto/complete-development.dto.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { CreateRequestDto } from './dto/create-request.dto.js';
import { DeclineRequestDto } from './dto/decline-request.dto.js';
import { HodRejectRequestDto } from './dto/hod-reject-request.dto.js';
import { PrioritizeRequestDto } from './dto/prioritize-request.dto.js';
import { QaFailDto } from './dto/qa-fail.dto.js';
import { QaPassDto } from './dto/qa-pass.dto.js';
import { QueryRequestsDto } from './dto/query-requests.dto.js';
import { RecordReleaseDto } from './dto/record-release.dto.js';
import { RequirementsReadinessDto } from './dto/requirements-readiness.dto.js';
import { ScheduleDevelopmentDto } from './dto/schedule-development.dto.js';
import { TechnicalAssessmentDto } from './dto/technical-assessment.dto.js';
import { TriageRequestDto } from './dto/triage-request.dto.js';
import { UatApproveDto } from './dto/uat-approve.dto.js';
import { UatRejectDto } from './dto/uat-reject.dto.js';
import { UpdateRequestDto } from './dto/update-request.dto.js';
import {
  MAX_ATTACHMENT_SIZE_BYTES,
  type UploadedRequestFile,
} from './requests.constants.js';
import { RequestAttachmentsService } from './request-attachments.service.js';
import { RequestCommentsService } from './request-comments.service.js';
import { RequestDeliveryService } from './request-delivery.service.js';
import { RequestIntakeService } from './request-intake.service.js';
import { RequestQueriesService } from './request-queries.service.js';
import { RequestsService } from './requests.service.js';

@ApiTags('Requests')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AuthorizationGuard)
@Controller('requests')
export class RequestsController {
  constructor(
    private readonly requestsService: RequestsService,
    private readonly requestQueriesService: RequestQueriesService,
    private readonly requestIntakeService: RequestIntakeService,
    private readonly requestDeliveryService: RequestDeliveryService,
    private readonly requestCommentsService: RequestCommentsService,
    private readonly requestAttachmentsService: RequestAttachmentsService,
  ) {}

  // ------------------------------------------------------------
  // MARK: New Request Form Context
  // ------------------------------------------------------------
  @Get('form-context')
  @RequirePermission(Permission.REQUESTS_CREATE)
  @ApiOperation({
    summary:
      'Get auto-populated requester, department, and approving HOD for the New Request form',
  })
  @ApiResponse({ status: 200, description: 'Auto-populated form context' })
  getFormContext(@CurrentUser() user: AuthenticatedUser) {
    return this.requestQueriesService.getFormContext(user);
  }

  // ------------------------------------------------------------
  // MARK: Create Request / Save Draft
  // ------------------------------------------------------------
  @Post()
  @RequirePermission(Permission.REQUESTS_CREATE)
  @ApiOperation({
    summary:
      'Create a new request draft (default) or submit directly when submit=true',
  })
  @ApiResponse({ status: 201, description: 'Draft saved or request submitted' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateRequestDto,
  ) {
    return this.requestsService.create(user, dto);
  }

  // ------------------------------------------------------------
  // MARK: View My Requests
  // ------------------------------------------------------------
  @Get('mine')
  @RequirePermission(Permission.REQUESTS_READ_OWN)
  @ApiOperation({
    summary:
      'List only the current user’s requests with optional status, type, and module filters',
  })
  @ApiResponse({ status: 200, description: 'Paginated list of own requests' })
  findMine(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: QueryRequestsDto,
  ) {
    return this.requestQueriesService.findMine(user, query);
  }

  // ------------------------------------------------------------
  // MARK: View Department Requests
  // ------------------------------------------------------------
  @Get('department')
  @RequirePermission(Permission.REQUESTS_READ_DEPARTMENT)
  @ApiOperation({
    summary:
      'List requests submitted in all departments assigned to the current HOD',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated list of department requests',
  })
  findDepartmentRequests(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: QueryRequestsDto,
  ) {
    return this.requestQueriesService.findDepartmentRequests(user, query);
  }

  // ------------------------------------------------------------
  // MARK: Technology Intake Queue
  // ------------------------------------------------------------
  @Get('intake-queue')
  @RequirePermission(Permission.REQUESTS_TRIAGE_PRODUCT)
  @ApiOperation({
    summary:
      'List incoming Pending Tech Review requests (HOD-approved + expedited critical defects)',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated Technology intake queue',
  })
  findIntakeQueue(@Query() query: QueryRequestsDto) {
    return this.requestQueriesService.findIntakeQueue(query);
  }

  // ------------------------------------------------------------
  // MARK: Development Plan
  // ------------------------------------------------------------
  @Get('development-plan')
  @RequirePermission(Permission.REQUESTS_READ_ALL)
  @ApiOperation({
    summary:
      'List approved, planned, and in-progress requests scheduled for development',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated development plan',
  })
  findDevelopmentPlan(@Query() query: QueryRequestsDto) {
    return this.requestQueriesService.findDevelopmentPlan(query);
  }

  // ------------------------------------------------------------
  // MARK: QA Queue
  // ------------------------------------------------------------
  @Get('qa-queue')
  @RequirePermission(Permission.REQUESTS_TEST)
  @ApiOperation({
    summary: 'List requests handed over to QA for testing (In QA)',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated QA testing queue',
  })
  findQaQueue(@Query() query: QueryRequestsDto) {
    return this.requestQueriesService.findQaQueue(query);
  }

  // ------------------------------------------------------------
  // MARK: Pending UAT Queue
  // ------------------------------------------------------------
  @Get('uat-queue')
  @Can.Anyone()
  @ApiOperation({
    summary:
      'List Pending UAT requests relevant to the requester or authorized HOD delegate',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated Pending UAT queue',
  })
  findUatQueue(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: QueryRequestsDto,
  ) {
    return this.requestQueriesService.findUatQueue(user, query);
  }

  // ------------------------------------------------------------
  // MARK: Requester Dashboard
  // ------------------------------------------------------------
  @Get('dashboard/me')
  @Can.Anyone()
  @ApiOperation({
    summary: 'Get personal request statistics grouped by status',
  })
  @ApiResponse({ status: 200, description: 'Requester dashboard statistics' })
  getRequesterDashboard(@CurrentUser() user: AuthenticatedUser) {
    return this.requestQueriesService.getRequesterDashboard(user);
  }

  // ------------------------------------------------------------
  // MARK: Department HOD Dashboard
  // ------------------------------------------------------------
  @Get('dashboard/department')
  @RequirePermission(Permission.REQUESTS_READ_DEPARTMENT)
  @ApiOperation({
    summary:
      'Get department request statistics and pending HOD approvals',
  })
  @ApiResponse({ status: 200, description: 'Department HOD dashboard' })
  getDepartmentDashboard(@CurrentUser() user: AuthenticatedUser) {
    return this.requestQueriesService.getDepartmentDashboard(user);
  }

  // ------------------------------------------------------------
  // MARK: Technology Pipeline Dashboard
  // ------------------------------------------------------------
  @Get('dashboard/pipeline')
  @RequirePermission(Permission.REQUESTS_READ_ALL)
  @ApiOperation({
    summary:
      'Get Technology pipeline statistics grouped by status, type, department, module, and impact',
  })
  @ApiResponse({ status: 200, description: 'Technology pipeline dashboard' })
  getPipelineDashboard() {
    return this.requestQueriesService.getPipelineDashboard();
  }

  // ------------------------------------------------------------
  // MARK: List Requests (RBAC Scoped)
  // ------------------------------------------------------------
  @Get()
  @Can.Anyone()
  @ApiOperation({
    summary:
      'List requests visible to the current user according to role permissions',
  })
  @ApiResponse({ status: 200, description: 'Paginated list of requests' })
  findAll(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: QueryRequestsDto,
  ) {
    return this.requestQueriesService.findAll(user, query);
  }

  // ------------------------------------------------------------
  // MARK: View Request Details
  // ------------------------------------------------------------
  @Get(':id')
  @Can.Anyone()
  @ApiOperation({
    summary:
      'View full request details, attachments, status, owner, reasons, release info, and available actions',
  })
  @ApiResponse({ status: 200, description: 'Request details' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  @ApiResponse({ status: 404, description: 'Request not found' })
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestQueriesService.findOne(id, user);
  }

  // ------------------------------------------------------------
  // MARK: View Request History
  // ------------------------------------------------------------
  @Get(':id/history')
  @Can.Anyone()
  @ApiOperation({
    summary:
      'View chronological status transitions, decision makers, timestamps, and comments for a request',
  })
  @ApiResponse({ status: 200, description: 'Request history' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  @ApiResponse({ status: 404, description: 'Request not found' })
  getHistory(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestQueriesService.getRequestHistory(id, user);
  }

  // ------------------------------------------------------------
  // MARK: Request Comments
  // ------------------------------------------------------------
  @Get(':id/comments')
  @Can.Anyone()
  @ApiOperation({ summary: 'List comments on a request' })
  @ApiResponse({ status: 200, description: 'Request comments' })
  getComments(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestCommentsService.getComments(id, user);
  }

  @Post(':id/comments')
  @Can.Anyone()
  @ApiOperation({ summary: 'Add a comment to a request' })
  @ApiResponse({ status: 201, description: 'Comment added' })
  addComment(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateCommentDto,
  ) {
    return this.requestCommentsService.addComment(id, user, dto);
  }

  @Delete(':id/comments/:commentId')
  @Can.Anyone()
  @ApiOperation({ summary: 'Delete a comment (author or admin)' })
  @ApiResponse({ status: 200, description: 'Comment deleted' })
  deleteComment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('commentId', ParseUUIDPipe) commentId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestCommentsService.deleteComment(id, commentId, user);
  }

  // ------------------------------------------------------------
  // MARK: Edit Request
  // ------------------------------------------------------------
  @Patch(':id')
  @RequirePermission(Permission.REQUESTS_CREATE)
  @ApiOperation({
    summary:
      'Edit a draft or submitted request before HOD approval (owner only)',
  })
  @ApiResponse({ status: 200, description: 'Request updated' })
  @ApiResponse({ status: 403, description: 'Editing not allowed' })
  @ApiResponse({ status: 404, description: 'Request not found' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: UpdateRequestDto,
  ) {
    return this.requestsService.update(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Submit Draft
  // ------------------------------------------------------------
  @Post(':id/submit')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_CREATE)
  @ApiOperation({
    summary:
      'Validate and submit a draft request, generate tracking ID, and route to workflow',
  })
  @ApiResponse({ status: 200, description: 'Request submitted' })
  @ApiResponse({ status: 400, description: 'Missing required fields or evidence' })
  @ApiResponse({ status: 403, description: 'Only request owner can submit' })
  submit(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestsService.submit(id, user);
  }

  // ------------------------------------------------------------
  // MARK: HOD Approve Request
  // ------------------------------------------------------------
  @Post(':id/hod-approve')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_APPROVE_BUSINESS)
  @ApiOperation({
    summary:
      'Approve a Pending HOD Approval request and route it to Technology review',
  })
  @ApiResponse({ status: 200, description: 'Request approved by HOD' })
  @ApiResponse({ status: 400, description: 'Request is not pending HOD approval' })
  @ApiResponse({ status: 403, description: 'Only the authorized HOD can approve' })
  hodApprove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestIntakeService.hodApprove(id, user);
  }

  // ------------------------------------------------------------
  // MARK: HOD Reject Request
  // ------------------------------------------------------------
  @Post(':id/hod-reject')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_APPROVE_BUSINESS)
  @ApiOperation({
    summary: 'Reject a Pending HOD Approval request with a required reason',
  })
  @ApiResponse({ status: 200, description: 'Request rejected by HOD' })
  @ApiResponse({
    status: 400,
    description: 'Request not pending approval or invalid rejection reason',
  })
  @ApiResponse({ status: 403, description: 'Only the authorized HOD can reject' })
  hodReject(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: HodRejectRequestDto,
  ) {
    return this.requestIntakeService.hodReject(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Review & Triage Request
  // ------------------------------------------------------------
  @Post(':id/triage')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_TRIAGE_PRODUCT)
  @ApiOperation({
    summary:
      'Triage a Pending Tech Review request (confirm module, validate severity, assign team, move to Under Assessment)',
  })
  @ApiResponse({ status: 200, description: 'Request moved to Under Assessment' })
  @ApiResponse({ status: 400, description: 'Request is not pending Tech Review' })
  triage(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: TriageRequestDto,
  ) {
    return this.requestIntakeService.triage(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Decline Request During Triage
  // ------------------------------------------------------------
  @Post(':id/decline')
  @HttpCode(HttpStatus.OK)
  @Can.Anyone()
  @ApiOperation({
    summary:
      'Decline a request during triage with a required reason (Product for features, QA for defects)',
  })
  @ApiResponse({ status: 200, description: 'Request declined' })
  @ApiResponse({ status: 400, description: 'Invalid status or decline reason' })
  @ApiResponse({
    status: 403,
    description: 'Caller lacks decline permission for this request type',
  })
  decline(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: DeclineRequestDto,
  ) {
    return this.requestIntakeService.decline(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Technical Assessment
  // ------------------------------------------------------------
  @Post(':id/assess')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_ASSESS_TECHNICAL)
  @ApiOperation({
    summary:
      'Record technical assessment (reproducibility, impact, risks, dependencies, effort, severity)',
  })
  @ApiResponse({ status: 200, description: 'Technical assessment saved' })
  @ApiResponse({ status: 400, description: 'Invalid status or missing reproducibility for defect' })
  assess(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: TechnicalAssessmentDto,
  ) {
    return this.requestIntakeService.assess(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Prioritize / Defer / Decline Request
  // ------------------------------------------------------------
  @Post(':id/prioritize')
  @HttpCode(HttpStatus.OK)
  @Can.Anyone()
  @ApiOperation({
    summary:
      'Prioritize an assessed request: APPROVE (with priority), DEFER (with reason), or DECLINE (with reason)',
  })
  @ApiResponse({ status: 200, description: 'Prioritization decision recorded' })
  @ApiResponse({ status: 400, description: 'Invalid status or missing required decision fields' })
  @ApiResponse({ status: 403, description: 'Only Tech HOD or Product Owner can prioritize' })
  prioritize(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: PrioritizeRequestDto,
  ) {
    return this.requestIntakeService.prioritize(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Requirements Readiness & Planning
  // ------------------------------------------------------------
  @Post(':id/finalize-requirements')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_TRIAGE_PRODUCT)
  @ApiOperation({
    summary:
      'Finalize user story / bug specification, acceptance criteria, and Definition of Ready to move to Planned',
  })
  @ApiResponse({ status: 200, description: 'Request moved to Planned' })
  @ApiResponse({ status: 400, description: 'Invalid status or Definition of Ready not confirmed' })
  finalizeRequirements(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: RequirementsReadinessDto,
  ) {
    return this.requestIntakeService.finalizeRequirements(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Schedule Request for Development
  // ------------------------------------------------------------
  @Post(':id/schedule-development')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_ASSESS_TECHNICAL)
  @ApiOperation({
    summary:
      'Schedule an approved or planned request into the backlog or sprint plan and record developer assignment',
  })
  @ApiResponse({ status: 200, description: 'Request scheduled for development' })
  @ApiResponse({
    status: 400,
    description: 'Invalid status, missing sprint name, or invalid developer assignee',
  })
  scheduleDevelopment(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: ScheduleDevelopmentDto,
  ) {
    return this.requestDeliveryService.scheduleDevelopment(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Start Development
  // ------------------------------------------------------------
  @Post(':id/start-development')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_IMPLEMENT)
  @ApiOperation({
    summary:
      'Start development on an eligible planned request and move it to In Progress',
  })
  @ApiResponse({ status: 200, description: 'Request moved to In Progress' })
  @ApiResponse({ status: 400, description: 'Request is not eligible for development' })
  @ApiResponse({ status: 403, description: 'Caller is not the assigned developer' })
  startDevelopment(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestDeliveryService.startDevelopment(id, user);
  }

  // ------------------------------------------------------------
  // MARK: Complete Development & Handover to QA
  // ------------------------------------------------------------
  @Post(':id/complete-development')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_IMPLEMENT)
  @ApiOperation({
    summary:
      'Complete implementation and code review and hand over the request to the QA queue',
  })
  @ApiResponse({ status: 200, description: 'Request moved to In QA' })
  @ApiResponse({
    status: 400,
    description: 'Request not In Progress, or implementation/code review not completed',
  })
  @ApiResponse({ status: 403, description: 'Caller is not the assigned developer' })
  completeDevelopment(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CompleteDevelopmentDto,
  ) {
    return this.requestDeliveryService.completeDevelopment(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Pass QA Verification
  // ------------------------------------------------------------
  @Post(':id/qa-pass')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_TEST)
  @ApiOperation({
    summary:
      'Approve a tested request after verifying acceptance criteria and regression testing, moving it to Pending UAT',
  })
  @ApiResponse({ status: 200, description: 'Request passed QA and moved to Pending UAT' })
  @ApiResponse({
    status: 400,
    description: 'Request not in QA, or acceptance criteria / regression testing not confirmed',
  })
  passQaVerification(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: QaPassDto,
  ) {
    return this.requestDeliveryService.passQaVerification(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Fail QA Verification
  // ------------------------------------------------------------
  @Post(':id/qa-fail')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_TEST)
  @ApiOperation({
    summary:
      'Record QA failure details, preserve previous test results, and return the request to In Progress for Engineering rework',
  })
  @ApiResponse({ status: 200, description: 'Request failed QA and returned to In Progress' })
  @ApiResponse({ status: 400, description: 'Request not in QA' })
  failQaVerification(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: QaFailDto,
  ) {
    return this.requestDeliveryService.failQaVerification(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Approve UAT
  // ------------------------------------------------------------
  @Post(':id/uat-approve')
  @HttpCode(HttpStatus.OK)
  @Can.Anyone()
  @ApiOperation({
    summary:
      'Approve Business UAT for a Pending UAT request and move it to Ready for Release',
  })
  @ApiResponse({
    status: 200,
    description: 'UAT approved and request moved to Ready for Release',
  })
  @ApiResponse({ status: 400, description: 'Request is not Pending UAT' })
  @ApiResponse({
    status: 403,
    description: 'Only the requester or authorized HOD delegate can approve UAT',
  })
  approveUat(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: UatApproveDto,
  ) {
    return this.requestDeliveryService.approveUat(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Reject UAT
  // ------------------------------------------------------------
  @Post(':id/uat-reject')
  @HttpCode(HttpStatus.OK)
  @Can.Anyone()
  @ApiOperation({
    summary:
      'Reject Business UAT with required feedback, preserve previous UAT results, and return request to In Progress',
  })
  @ApiResponse({
    status: 200,
    description: 'UAT rejected and request returned to In Progress',
  })
  @ApiResponse({ status: 400, description: 'Request is not Pending UAT' })
  @ApiResponse({
    status: 403,
    description: 'Only the requester or authorized HOD delegate can reject UAT',
  })
  rejectUat(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: UatRejectDto,
  ) {
    return this.requestDeliveryService.rejectUat(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Production Release Approval
  // ------------------------------------------------------------
  @Post(':id/release-approve')
  @HttpCode(HttpStatus.OK)
  @RequirePermission(Permission.REQUESTS_APPROVE_RELEASE)
  @ApiOperation({
    summary:
      'Authorize a Ready for Release request for production deployment after QA and UAT verification',
  })
  @ApiResponse({ status: 200, description: 'Production release authorized' })
  @ApiResponse({
    status: 400,
    description: 'Request not Ready for Release, or QA/UAT verification missing',
  })
  approveRelease(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: ApproveReleaseDto,
  ) {
    return this.requestDeliveryService.approveRelease(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Record Production Release
  // ------------------------------------------------------------
  @Post(':id/release')
  @HttpCode(HttpStatus.OK)
  @Can.Anyone()
  @ApiOperation({
    summary:
      'Record production release version and deployment date, move to Released, and notify requester',
  })
  @ApiResponse({ status: 200, description: 'Request moved to Released' })
  @ApiResponse({
    status: 400,
    description: 'Request not Ready for Release or not authorized for release',
  })
  @ApiResponse({
    status: 403,
    description: 'Only authorized Technology users can record a production release',
  })
  recordRelease(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: RecordReleaseDto,
  ) {
    return this.requestDeliveryService.recordRelease(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Verify and Close Request
  // ------------------------------------------------------------
  @Post(':id/close')
  @HttpCode(HttpStatus.OK)
  @Can.Anyone()
  @ApiOperation({
    summary:
      'Confirm production verification on a Released request and close it while preserving full history',
  })
  @ApiResponse({ status: 200, description: 'Request verified and closed' })
  @ApiResponse({
    status: 400,
    description:
      'Request not Released, production verification not completed, or release info missing',
  })
  @ApiResponse({
    status: 403,
    description:
      'Only the requester or a Technology representative can verify and close this request',
  })
  closeRequest(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CloseRequestDto,
  ) {
    return this.requestDeliveryService.closeRequest(id, user, dto);
  }

  // ------------------------------------------------------------
  // MARK: Delete Draft
  // ------------------------------------------------------------
  @Delete(':id')
  @RequirePermission(Permission.REQUESTS_CREATE)
  @ApiOperation({ summary: 'Delete a draft request (owner only)' })
  @ApiResponse({ status: 200, description: 'Draft deleted' })
  @ApiResponse({ status: 400, description: 'Only draft requests can be deleted' })
  @ApiResponse({ status: 403, description: 'Only request owner can delete' })
  deleteDraft(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestsService.deleteDraft(id, user);
  }

  // ------------------------------------------------------------
  // MARK: Upload Attachment
  // ------------------------------------------------------------
  @Post(':id/attachments')
  @RequirePermission(Permission.REQUESTS_CREATE)
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: MAX_ATTACHMENT_SIZE_BYTES },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
      required: ['file'],
    },
  })
  @ApiOperation({
    summary:
      'Upload evidence (defects: PNG/JPG/JPEG/WEBP/MP4/MOV, max 5 files, 100 MB) or supporting material (features)',
  })
  @ApiResponse({ status: 201, description: 'Attachment uploaded' })
  @ApiResponse({ status: 400, description: 'Unsupported format, size, or count limit' })
  uploadAttachment(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @UploadedFile() file: UploadedRequestFile | undefined,
  ) {
    return this.requestAttachmentsService.uploadAttachment(id, user, file);
  }

  // ------------------------------------------------------------
  // MARK: Download Attachment
  // ------------------------------------------------------------
  @Get(':id/attachments/:attachmentId')
  @Can.Anyone()
  @ApiOperation({
    summary: 'Download a request attachment (authorized users only)',
  })
  @ApiResponse({ status: 200, description: 'Attachment file stream' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  @ApiResponse({ status: 404, description: 'Attachment not found' })
  async downloadAttachment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
    @CurrentUser() user: AuthenticatedUser,
    @Res({ passthrough: true }) res: Response,
  ) {
    const attachment = await this.requestAttachmentsService.getAttachmentForDownload(
      id,
      attachmentId,
      user,
    );

    const safeFilename = attachment.originalName.replace(/["\r\n]/g, '_');
    res.set({
      'Content-Type': attachment.mimeType,
      'Content-Disposition': `inline; filename="${safeFilename}"`,
    });

    return new StreamableFile(createReadStream(attachment.storagePath));
  }

  // ------------------------------------------------------------
  // MARK: Delete Attachment
  // ------------------------------------------------------------
  @Delete(':id/attachments/:attachmentId')
  @RequirePermission(Permission.REQUESTS_CREATE)
  @ApiOperation({
    summary: 'Remove an attachment from an editable request (owner only)',
  })
  @ApiResponse({ status: 200, description: 'Attachment deleted' })
  @ApiResponse({ status: 400, description: 'Cannot remove last evidence of a submitted defect' })
  @ApiResponse({ status: 403, description: 'Editing not allowed' })
  deleteAttachment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('attachmentId', ParseUUIDPipe) attachmentId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.requestAttachmentsService.deleteAttachment(id, attachmentId, user);
  }
}
