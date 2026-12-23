import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

import { AuthorRdo } from './author.rdo';
import { CommentRdo } from './comment.rdo';
import { PostStatus, PostType } from '@project/shared/app/types';

export class PostDetailsRdo {
  @ApiProperty({ description: 'The unique post ID', example: '13' })
  @Expose()
  public id: string;

  @ApiProperty({ description: 'Post type', enum: PostType, example: PostType.Text })
  @Expose()
  public type: PostType;

  @ApiProperty({ description: 'Post author id', example: '13' })
  @Expose()
  public authorId: string;

  @ApiProperty({ description: 'Post status', enum: PostStatus, example: PostStatus.Published })
  @Expose()
  public status: PostStatus;

  @ApiProperty({ description: 'Post tags', example: ['travel'] })
  @Expose()
  public tags?: string[];

  @ApiProperty({ description: 'Post title', example: 'My first post' })
  @Expose()
  public title?: string;

  @ApiProperty({ description: 'Video url' })
  @Expose()
  public videoUrl?: string;

  @ApiProperty({ description: 'Announce text' })
  @Expose()
  public announceText?: string;

  @ApiProperty({ description: 'Post text' })
  @Expose()
  public text?: string;

  @ApiProperty({ description: 'Quote text' })
  @Expose()
  public quoteText?: string;

  @ApiProperty({ description: 'Quote author' })
  @Expose()
  public quoteAuthor?: string;

  @ApiProperty({ description: 'Photo path' })
  @Expose()
  public photo?: string;

  @ApiProperty({ description: 'Link url' })
  @Expose()
  public linkUrl?: string;

  @ApiProperty({ description: 'Link description' })
  @Expose()
  public description?: string;

  @ApiProperty({ description: 'Post created date' })
  @Expose()
  public createdAt?: Date;

  @ApiProperty({ description: 'Post published date' })
  @Expose()
  public publishedAt?: Date;

  @ApiProperty({ description: 'Repost flag' })
  @Expose()
  public isRepost?: boolean;

  @ApiProperty({ description: 'Original post id' })
  @Expose()
  public originalPostId?: string;

  @ApiProperty({ description: 'Original author id' })
  @Expose()
  public originalAuthorId?: string;

  @ApiProperty({ description: 'Likes count', example: 42 })
  @Expose()
  public likesCount: number;

  @ApiProperty({ description: 'Comments count', example: 10 })
  @Expose()
  public commentsCount: number;

  @ApiProperty({ description: 'Post author information', type: AuthorRdo })
  @Expose()
  public author: AuthorRdo;

  @ApiProperty({ description: 'Post comments', type: CommentRdo, isArray: true })
  @Expose()
  public comments: CommentRdo[];
}
