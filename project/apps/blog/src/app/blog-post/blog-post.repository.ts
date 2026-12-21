import { Injectable } from '@nestjs/common';

import { Post } from '@project/shared/app/types';
import { PrismaClientService } from '@project/shared/blog/models';
import { BasePostgresRepository } from '@project/shared/core';
import { BlogPostEntity } from './blog-post.entity';

@Injectable()
export class BlogPostRepository extends BasePostgresRepository<BlogPostEntity, Post> {
  constructor(
    protected readonly client: PrismaClientService,
  ) {
    super(client, BlogPostEntity.fromObject);
  }

  public async save(entity: BlogPostEntity): Promise<BlogPostEntity> {
    const pojoEntity = entity.toPOJO();
    const record = await this.client.post.create({
      data: {
        type: pojoEntity.type,
        authorId: pojoEntity.authorId,
        status: pojoEntity.status,
        tags: pojoEntity.tags,
        title: pojoEntity.title,
        videoUrl: pojoEntity.videoUrl,
        announceText: pojoEntity.announceText,
        text: pojoEntity.text,
        quoteText: pojoEntity.quoteText,
        quoteAuthor: pojoEntity.quoteAuthor,
        photo: pojoEntity.photo,
        linkUrl: pojoEntity.linkUrl,
        description: pojoEntity.description,
        publishedAt: pojoEntity.publishedAt,
        isRepost: pojoEntity.isRepost,
        originalPostId: pojoEntity.originalPostId,
        originalAuthorId: pojoEntity.originalAuthorId,
      },
    });

    entity.id = record.id;
    return entity;
  }

  public async findById(id: string): Promise<BlogPostEntity | null> {
    const document = await this.client.post.findUnique({
      where: { id },
    });

    if (!document) {
      return null;
    }

    return this.createEntityFromDocument(document as unknown as Post);
  }

  public async update(id: string, entity: BlogPostEntity): Promise<BlogPostEntity> {
    const pojoEntity = entity.toPOJO();
    const updatedPost = await this.client.post.update({
      where: { id },
      data: {
        type: pojoEntity.type,
        authorId: pojoEntity.authorId,
        status: pojoEntity.status,
        tags: pojoEntity.tags,
        title: pojoEntity.title,
        videoUrl: pojoEntity.videoUrl,
        announceText: pojoEntity.announceText,
        text: pojoEntity.text,
        quoteText: pojoEntity.quoteText,
        quoteAuthor: pojoEntity.quoteAuthor,
        photo: pojoEntity.photo,
        linkUrl: pojoEntity.linkUrl,
        description: pojoEntity.description,
        publishedAt: pojoEntity.publishedAt,
        isRepost: pojoEntity.isRepost,
        originalPostId: pojoEntity.originalPostId,
        originalAuthorId: pojoEntity.originalAuthorId,
      },
    });

    return this.createEntityFromDocument(updatedPost as unknown as Post) as BlogPostEntity;
  }

  public async deleteById(id: string): Promise<void> {
    await this.client.post.delete({
      where: { id },
    });
  }

  public async findAll(): Promise<BlogPostEntity[]> {
    const documents = await this.client.post.findMany();
    return documents.map(
      (document) => this.createEntityFromDocument(document as unknown as Post) as BlogPostEntity,
    );
  }
}
