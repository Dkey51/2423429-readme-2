import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

import { PostRdo } from './post.rdo';

export class BlogPostWithPaginationRdo {
  @ApiProperty({ type: PostRdo, isArray: true, description: 'List of found posts' })
  @Expose()
  public entities: PostRdo[];

  @ApiProperty({ example: 10, description: 'Total pages count' })
  @Expose()
  public totalPages: number;

  @ApiProperty({ example: 100, description: 'Total items count' })
  @Expose()
  public totalItems: number;

  @ApiProperty({ example: 1, description: 'Current page number' })
  @Expose()
  public currentPage: number;

  @ApiProperty({ example: 25, description: 'Items per page' })
  @Expose()
  public itemsPerPage: number;
}
