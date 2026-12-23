import { Inject, Injectable } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { ConfigType } from '@nestjs/config';

import { CreateNotificationDto } from './dto/create-notification.dto';
import { RabbitRouting } from '@project/shared/app/types';
import { rabbitConfig } from '@project/shared/config/account';

@Injectable()
export class NotifyService {
  constructor(
    private readonly rabbitClient: AmqpConnection,
    @Inject(rabbitConfig.KEY)
    private readonly rabbitOptions: ConfigType<typeof rabbitConfig>,
  ) {}

  public async publishNewPost(dto: CreateNotificationDto) {
    return this.rabbitClient.publish<CreateNotificationDto>(
      this.rabbitOptions.exchange,
      RabbitRouting.NewPost,
      { ...dto },
    );
  }
}
