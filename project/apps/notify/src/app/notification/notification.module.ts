import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { NotificationModel, NotificationSchema } from './notification.model';
import { NotificationService } from './notification.service';
import { NotificationRepository } from './notification.repository';
import { NotificationController } from './notification.controller';
import { NotifyController } from './notify.controller';
import { EmailSubscriberModule } from '../email-subscriber/email-subscriber.module';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: NotificationModel.name, schema: NotificationSchema },
    ]),
    EmailSubscriberModule,
    MailModule,
  ],
  controllers: [NotificationController, NotifyController],
  providers: [NotificationService, NotificationRepository],
})
export class NotificationModule {}
