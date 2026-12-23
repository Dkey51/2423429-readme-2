import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ description: 'Comment text', example: 'Great post!' })
  @IsString()
  @Length(10, 300)
  public message: string;
}
