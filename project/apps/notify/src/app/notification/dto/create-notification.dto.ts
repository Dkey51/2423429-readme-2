import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateNotificationDto {
  @ApiProperty({ description: 'Post id', example: 'a1e9f4b2-6f7a-4c4d-9b0e-2d3a5c6f8e01' })
  @IsString()
  public postId: string;

  @ApiProperty({ description: 'Post title', example: 'Новая публикация' })
  @IsString()
  public title: string;

  @ApiProperty({ description: 'Post announce text', example: 'Краткий анонс' })
  @IsOptional()
  @IsString()
  public announceText?: string;

  @ApiProperty({ description: 'Post type', example: 'text' })
  @IsString()
  public type: string;
}
