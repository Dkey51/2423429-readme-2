import { Subscriber } from '@project/shared/app/types';
import { Entity } from '@project/shared/core';

export class EmailSubscriberEntity implements Subscriber, Entity<string> {
  public id?: string;
  public email!: string;
  public firstname!: string;
  public lastname!: string;

  constructor(subscriber?: Subscriber) {
    if (subscriber) {
      this.populate(subscriber);
    }
  }

  public populate(data: Subscriber): EmailSubscriberEntity {
    this.email = data.email;
    this.firstname = data.firstname;
    this.lastname = data.lastname;
    return this;
  }

  public toPOJO() {
    return {
      id: this.id,
      email: this.email,
      firstname: this.firstname,
      lastname: this.lastname,
    };
  }

  static fromObject(data: Subscriber & { _id?: unknown }): EmailSubscriberEntity {
    const { _id, ...subscriberData } = data;
    const entity = new EmailSubscriberEntity(subscriberData);
    entity.id = _id !== undefined ? String(_id) : subscriberData.id;
    return entity;
  }
}
