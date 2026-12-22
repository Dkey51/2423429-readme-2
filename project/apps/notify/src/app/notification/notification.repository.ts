import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { BaseMongoRepository } from '@project/shared/core';
import { NotificationEntity } from './notification.entity';
import { NotificationModel } from './notification.model';

@Injectable()
export class NotificationRepository extends BaseMongoRepository<NotificationEntity, NotificationModel> {
  constructor(
    @InjectModel(NotificationModel.name) notificationModel: Model<NotificationModel>,
  ) {
    super(notificationModel, NotificationEntity.fromObject);
  }

  public async findAllUnsent(): Promise<NotificationEntity[]> {
    const documents = await this.model.find({ sent: false }).exec();
    return documents.map(
      (document) => this.createEntityFromDocument(document as NotificationModel) as NotificationEntity,
    );
  }
}
