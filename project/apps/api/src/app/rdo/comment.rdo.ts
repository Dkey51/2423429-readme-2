import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CommentRdo {
  @ApiProperty({ description: 'The unique comment ID', example: '13' })
  @Expose()
  public id: string;

  @ApiProperty({ description: 'Comment text', example: 'Great post!' })
  @Expose()
  public message: string;

  @ApiProperty({ description: 'Post id', example: 'a1e9f4b2-6f7a-4c4d-9b0e-2d3a5c6f8e01' })
  @Expose()
  public postId: string;

  @ApiProperty({ description: 'User id', example: '658170cbb954e9f5b905ccf4' })
  @Expose()
  public userId: string;

  @ApiProperty({ description: 'Comment created date' })
  @Expose()
  public createdAt?: Date;
}
