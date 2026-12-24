import { Controller, HttpStatus, Param, ParseUUIDPipe, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import { TokenPayload } from '@project/shared/app/types';
import { LikesService } from './likes.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

interface RequestWithUser {
  user?: TokenPayload;
}

@ApiTags('likes')
@Controller('posts/:postId/likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @ApiBearerAuth()
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Like created.' })
  @UseGuards(JwtAuthGuard)
  @Post()
  public async create(
    @Param('postId', ParseUUIDPipe) postId: string,
    @Req() { user }: RequestWithUser,
  ) {
    return this.likesService.createLike(postId, user.sub);
  }
}
