import { IsOptional, IsString } from 'class-validator';

export class LikeQuery {
  @IsString()
  @IsOptional()
  public postId?: string;
}
