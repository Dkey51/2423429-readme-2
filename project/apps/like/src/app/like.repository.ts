import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { BaseMongoRepository } from '@project/shared/core';
import { LikeEntity } from './like.entity';
import { LikeModel } from './like.model';
import { LikeQuery } from './like.query';

@Injectable()
export class LikeRepository extends BaseMongoRepository<LikeEntity, LikeModel> {
  constructor(
    @InjectModel(LikeModel.name) likeModel: Model<LikeModel>
  ) {
    super(likeModel, LikeEntity.fromObject);
  }

  public async findAll(query?: LikeQuery): Promise<LikeEntity[]> {
    const filter = query?.postId ? { postId: query.postId } : {};
    const documents = await this.model.find(filter).exec();
    return documents.map(
      (document) => this.createEntityFromDocument(document as LikeModel) as LikeEntity
    );
  }
}
