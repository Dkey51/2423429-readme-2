import { Notification } from '@project/shared/app/types';
import { Entity } from '@project/shared/core';

export class NotificationEntity implements Notification, Entity<string> {
  public id?: string;
  public postId!: string;
  public title!: string;
  public announceText?: string;
  public type!: string;
  public createdAt?: Date;
  public sent!: boolean;

  constructor(notification?: Notification) {
    if (notification) {
      this.populate(notification);
    }
  }

  public populate(data: Notification): NotificationEntity {
    this.postId = data.postId;
    this.title = data.title;
    this.announceText = data.announceText;
    this.type = data.type;
    this.createdAt = data.createdAt;
    this.sent = data.sent ?? false;
    return this;
  }

  public toPOJO() {
    return {
      id: this.id,
      postId: this.postId,
      title: this.title,
      announceText: this.announceText,
      type: this.type,
      createdAt: this.createdAt,
      sent: this.sent,
    };
  }

  static fromObject(data: Notification & { _id?: unknown }): NotificationEntity {
    const { _id, ...notificationData } = data;
    const entity = new NotificationEntity(notificationData);
    entity.id = _id !== undefined ? String(_id) : notificationData.id;
    return entity;
  }
}
