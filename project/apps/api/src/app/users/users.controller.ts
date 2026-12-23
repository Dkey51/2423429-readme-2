import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { MongoIdValidationPipe } from '@project/shared/core';

import { UsersService } from './users.service';
import { AuthorRdo } from '../rdo/author.rdo';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiResponse({ type: AuthorRdo, status: HttpStatus.OK, description: 'User found' })
  @Get(':id')
  public async show(@Param('id', MongoIdValidationPipe) id: string) {
    return this.usersService.getUser(id);
  }
}
