import { Injectable } from '@nestjs/common';

import { NotificationRepository } from './notification.repository';
import { NotificationEntity } from './notification.entity';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { EmailSubscriberService } from '../email-subscriber/email-subscriber.service';
import { MailService } from '../mail/mail.service';

@Injectable()
export class NotificationService {
  constructor(
    private readonly notificationRepository: NotificationRepository,
    private readonly emailSubscriberService: EmailSubscriberService,
    private readonly mailService: MailService,
  ) {}

  public async createNotification(dto: CreateNotificationDto): Promise<NotificationEntity> {
    const notification = new NotificationEntity({
      ...dto,
      sent: false,
    });
    return this.notificationRepository.save(notification);
  }

  public async sendNewsletter(): Promise<number> {
    const [notifications, subscribers] = await Promise.all([
      this.notificationRepository.findAllUnsent(),
      this.emailSubscriberService.getAllSubscribers(),
    ]);

    const emails = subscribers.map((subscriber) => subscriber.email);
    let sentCount = 0;

    for (const notification of notifications) {
      if (emails.length > 0) {
        await this.mailService.sendNewPostNotification(emails, notification);
      }

      notification.sent = true;
      await this.notificationRepository.update(notification.id, notification);
      sentCount++;
    }

    return sentCount;
  }
}
