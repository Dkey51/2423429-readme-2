import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus,
  Param, ParseUUIDPipe, Patch, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';

import { PostStatus, PostType, SortDirection, TokenPayload } from '@project/shared/app/types';
import { PostsService } from './posts.service';
import { CreatePostDto } from '../dto/create-post.dto';
import { PostRdo } from '../rdo/post.rdo';
import { PostListRdo } from '../rdo/post-list.rdo';
import { PostDetailsRdo } from '../rdo/post-details.rdo';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

interface RequestWithUser {
  user?: TokenPayload;
}

@ApiTags('posts')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @ApiResponse({ type: PostListRdo, status: HttpStatus.OK, description: 'Posts found.' })
  @ApiQuery({ name: 'limit', required: false, example: 25 })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'sortBy', required: false, enum: ['createdAt', 'publishedAt'] })
  @ApiQuery({ name: 'sortDirection', required: false, enum: SortDirection })
  @ApiQuery({ name: 'type', required: false, enum: PostType })
  @ApiQuery({ name: 'status', required: false, enum: PostStatus })
  @ApiQuery({ name: 'tag', required: false })
  @ApiQuery({ name: 'userId', required: false })
  @ApiQuery({ name: 'title', required: false })
  @Get()
  public async index(@Query() query: Record<string, unknown>) {
    return this.postsService.getAllPosts(query);
  }

  @ApiResponse({ type: PostDetailsRdo, status: HttpStatus.OK, description: 'Post found.' })
  @Get(':id')
  public async show(@Param('id', ParseUUIDPipe) id: string) {
    return this.postsService.getPostDetails(id);
  }

  @ApiBearerAuth()
  @ApiResponse({ type: PostRdo, status: HttpStatus.CREATED, description: 'Post created.' })
  @UseGuards(JwtAuthGuard)
  @Post()
  public async create(@Body() dto: CreatePostDto, @Req() { user }: RequestWithUser) {
    return this.postsService.createPost(dto, user.sub);
  }

  @ApiBearerAuth()
  @ApiResponse({ type: PostRdo, status: HttpStatus.OK, description: 'Post updated.' })
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  public async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: Partial<CreatePostDto>,
  ) {
    return this.postsService.updatePost(id, dto);
  }

  @ApiBearerAuth()
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Post deleted.' })
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  public async delete(@Param('id', ParseUUIDPipe) id: string) {
    await this.postsService.deletePost(id);
  }
}
