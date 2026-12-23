import { MailerService } from '@nestjs-modules/mailer';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';

import { EMAIL_ADD_SUBSCRIBER_SUBJECT, EMAIL_NEW_POSTS_SUBJECT } from './mail.constant';
import { Subscriber, Notification } from '@project/shared/app/types';
import { notifyConfig } from '@project/shared/config/notify';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  @Inject(notifyConfig.KEY)
  private readonly notifyOptions: ConfigType<typeof notifyConfig>;

  public async sendNotifyNewSubscriber(subscriber: Subscriber) {
    await this.mailerService.sendMail({
      from: this.notifyOptions.mail.from,
      to: subscriber.email,
      subject: EMAIL_ADD_SUBSCRIBER_SUBJECT,
      template: './add-subscriber',
      context: {
        user: `${subscriber.firstname} ${subscriber.lastname}`,
        email: `${subscriber.email}`,
      },
    });
  }

  public async sendNewPostsDigest(emails: string[], notifications: Notification[]) {
    if (emails.length === 0 || notifications.length === 0) {
      return;
    }

    await this.mailerService.sendMail({
      from: this.notifyOptions.mail.from,
      to: emails,
      subject: EMAIL_NEW_POSTS_SUBJECT,
      template: './new-post',
      context: {
        posts: notifications.map((notification) => ({
          title: notification.title,
          announceText: notification.announceText ?? '',
        })),
      },
    });
  }
}
