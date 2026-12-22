import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateSubscriberDto {
  @ApiProperty({ description: 'Subscriber email', example: 'user@readme.ru' })
  @IsEmail()
  public email: string;

  @ApiProperty({ description: 'Subscriber first name', example: 'Keks' })
  @IsString()
  public firstname: string;

  @ApiProperty({ description: 'Subscriber last name', example: 'Ivanov' })
  @IsString()
  public lastname: string;
}
