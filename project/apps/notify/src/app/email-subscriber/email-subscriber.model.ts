import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Subscriber } from '@project/shared/app/types';

@Schema({
  collection: 'subscribers',
  timestamps: true,
})
export class EmailSubscriberModel extends Document implements Subscriber {
  @Prop({ required: true, unique: true })
  public email: string;

  @Prop({ required: true })
  public firstname: string;

  @Prop({ required: true })
  public lastname: string;
}

export const EmailSubscriberSchema = SchemaFactory.createForClass(EmailSubscriberModel);
