import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class AuthorRdo {
  @ApiProperty({ description: 'The unique author ID', example: '658170cbb954e9f5b905ccf4' })
  @Expose()
  public id: string;

  @ApiProperty({ description: 'Author email', example: 'user@readme.local' })
  @Expose()
  public email: string;

  @ApiProperty({ description: 'Author first name', example: 'Keks' })
  @Expose()
  public firstname: string;

  @ApiProperty({ description: 'Author last name', example: 'Ivanov' })
  @Expose()
  public lastname: string;

  @ApiProperty({ description: 'Author avatar path', example: '/images/user.png' })
  @Expose()
  public avatar?: string;
}
