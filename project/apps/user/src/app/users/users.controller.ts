import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { MongoIdValidationPipe } from '@project/shared/core';
import { fillDto } from '@project/shared/helpers';

import { AuthenticationService } from '../authentication/authentication.service';
import { UserRdo } from '../authentication/rdo/user.rdo';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly authService: AuthenticationService,
  ) {}

  @ApiResponse({ type: UserRdo, status: HttpStatus.OK, description: 'User found' })
  @Get(':id')
  public async show(@Param('id', MongoIdValidationPipe) id: string) {
    const existUser = await this.authService.getUser(id);
    return fillDto(UserRdo, existUser.toPOJO());
  }
}
