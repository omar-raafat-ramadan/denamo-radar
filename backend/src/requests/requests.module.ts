import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { MailModule } from '../mail/mail.module.js';
import { NotificationsModule } from '../notifications/notifications.module.js';
import { RequestAccessService } from './request-access.service.js';
import { RequestAttachmentsService } from './request-attachments.service.js';
import { RequestCommentsService } from './request-comments.service.js';
import { RequestDeliveryService } from './request-delivery.service.js';
import { RequestIntakeService } from './request-intake.service.js';
import { RequestNotificationsService } from './request-notifications.service.js';
import { RequestQueriesService } from './request-queries.service.js';
import { RequestsController } from './requests.controller.js';
import { RequestsRepository } from './requests.repository.js';
import { RequestsService } from './requests.service.js';

@Module({
  imports: [AuthModule, MailModule, NotificationsModule],
  controllers: [RequestsController],
  providers: [
    RequestsRepository,
    RequestAccessService,
    RequestNotificationsService,
    RequestsService,
    RequestQueriesService,
    RequestIntakeService,
    RequestDeliveryService,
    RequestCommentsService,
    RequestAttachmentsService,
  ],
  exports: [
    RequestsRepository,
    RequestsService,
    RequestQueriesService,
    RequestIntakeService,
    RequestDeliveryService,
  ],
})
export class RequestsModule {}
