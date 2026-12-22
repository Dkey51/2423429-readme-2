import { IsOptional, IsString } from 'class-validator';

export class CommentQuery {
  @IsString()
  @IsOptional()
  public postId?: string;
}
