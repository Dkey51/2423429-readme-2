import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Notification } from '@project/shared/app/types';

@Schema({
  collection: 'notifications',
  timestamps: true,
})
export class NotificationModel extends Document implements Notification {
  @Prop({ required: true })
  public postId: string;

  @Prop({ required: true })
  public title: string;

  @Prop()
  public announceText?: string;

  @Prop({ required: true })
  public type: string;

  @Prop({ required: true, default: false })
  public sent: boolean;
}

export const NotificationSchema = SchemaFactory.createForClass(NotificationModel);
