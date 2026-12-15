import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { RequestStatus, RequestType } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { PermissionsService } from '../auth/permissions/permissions.service.js';
import { RequestAccessService } from './request-access.service.js';
import type { UploadedRequestFile } from './requests.constants.js';
import { RequestsRepository } from './requests.repository.js';
import { validateAttachmentUpload } from './requests.validator.js';

const UPLOADS_ROOT = path.resolve(process.cwd(), 'uploads', 'requests');

@Injectable()
export class RequestAttachmentsService {
  constructor(
    private readonly requestsRepository: RequestsRepository,
    private readonly permissionsService: PermissionsService,
    private readonly access: RequestAccessService,
    private readonly i18n: I18nService,
  ) {}

  async uploadAttachment(
    requestId: string,
    user: AuthenticatedUser,
    file: UploadedRequestFile | undefined,
  ) {
    const existing =
      await this.requestsRepository.findRawWithAttachments(requestId);
    if (!existing) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    this.access.assertCanEdit(existing, user);

    const ext = validateAttachmentUpload(
      existing.type,
      file,
      existing.attachments.length,
      this.i18n,
    );

    const storedName = `${randomUUID()}${ext}`;
    const requestDir = path.join(UPLOADS_ROOT, requestId);
    const storagePath = path.join(requestDir, storedName);

    await fs.mkdir(requestDir, { recursive: true });
    await fs.writeFile(storagePath, file!.buffer);

    const attachment = await this.requestsRepository.addAttachment({
      requestId,
      uploadedById: user.id,
      originalName: file!.originalname,
      storedName,
      mimeType: file!.mimetype,
      size: file!.size,
      storagePath,
    });

    return {
      message: this.i18n.t('messages.attachmentUploaded'),
      attachment: {
        ...attachment,
        downloadUrl: `/requests/${requestId}/attachments/${attachment.id}`,
      },
    };
  }

  async getAttachmentForDownload(
    requestId: string,
    attachmentId: string,
    user: AuthenticatedUser,
  ) {
    const request = await this.requestsRepository.findById(requestId);
    if (!request) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    const permissions = await this.permissionsService.getPermissionsForRole(
      user.role,
    );
    const assignedDepartmentIds =
      await this.access.resolveAccessibleDepartmentIds(user);
    this.access.assertCanView(request, user, permissions, assignedDepartmentIds);

    const attachment = await this.requestsRepository.findAttachmentById(
      requestId,
      attachmentId,
    );
    if (!attachment) {
      throw new NotFoundException(this.i18n.t('errors.attachmentNotFound'));
    }

    return attachment;
  }

  async deleteAttachment(
    requestId: string,
    attachmentId: string,
    user: AuthenticatedUser,
  ) {
    const existing =
      await this.requestsRepository.findRawWithAttachments(requestId);
    if (!existing) {
      throw new NotFoundException(this.i18n.t('errors.requestNotFound'));
    }

    this.access.assertCanEdit(existing, user);

    const attachment = await this.requestsRepository.findAttachmentById(
      requestId,
      attachmentId,
    );
    if (!attachment) {
      throw new NotFoundException(this.i18n.t('errors.attachmentNotFound'));
    }

    if (
      existing.status !== RequestStatus.DRAFT &&
      existing.type === RequestType.DEFECT &&
      existing.attachments.length <= 1
    ) {
      throw new BadRequestException(
        this.i18n.t('errors.defectEvidenceRequired'),
      );
    }

    await this.requestsRepository.deleteAttachment(attachment.id);
    await fs.unlink(attachment.storagePath).catch(() => undefined);

    return { message: this.i18n.t('messages.attachmentDeleted') };
  }
}
