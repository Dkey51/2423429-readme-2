import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';

import { NotifyConfigModule, getMongooseOptions } from '@project/shared/config/notify';
import { getRabbitMQOptions } from '@project/shared/helpers';
import { EmailSubscriberModule } from './email-subscriber/email-subscriber.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [
    NotifyConfigModule,
    MongooseModule.forRootAsync(getMongooseOptions()),
    RabbitMQModule.forRootAsync(RabbitMQModule, getRabbitMQOptions('application.rabbit')),
    EmailSubscriberModule,
    NotificationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
