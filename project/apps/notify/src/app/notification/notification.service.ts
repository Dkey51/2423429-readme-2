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

    if (notifications.length === 0) {
      return 0;
    }

    // Все накопленные обновления отправляются одним письмом-дайджестом,
    // чтобы не походить на спам-рассылку.
    await this.mailService.sendNewPostsDigest(emails, notifications);

    for (const notification of notifications) {
      notification.sent = true;
      await this.notificationRepository.update(notification.id, notification);
    }

    return notifications.length;
  }
}
