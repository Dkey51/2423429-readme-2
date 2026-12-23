import { IsOptional, IsString } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  public postId: string;

  @IsString()
  public title: string;

  @IsOptional()
  @IsString()
  public announceText?: string;

  @IsString()
  public type: string;
}
