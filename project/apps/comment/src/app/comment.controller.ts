import { Body, Controller, Delete, Get, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { fillDto } from '@project/shared/helpers';
import { MongoIdValidationPipe } from '@project/shared/core';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CommentRdo } from './rdo/comment.rdo';
import { CommentQuery } from './comment.query';

@ApiTags('comments')
@Controller('comments')
export class CommentController {
  constructor(
    private readonly commentService: CommentService
  ) {}

  @ApiResponse({ status: HttpStatus.CREATED, description: 'Comment created.' })
  @Post()
  public async create(@Body() dto: CreateCommentDto) {
    const newComment = await this.commentService.create(dto);
    return fillDto(CommentRdo, newComment.toPOJO());
  }

  @ApiResponse({ type: CommentRdo, status: HttpStatus.OK, description: 'Comments found.' })
  @ApiQuery({ name: 'postId', required: false, description: 'Filter comments by post id' })
  @Get()
  public async index(@Query() query: CommentQuery) {
    const comments = await this.commentService.findAll(query);
    return comments.map((comment) => fillDto(CommentRdo, comment.toPOJO()));
  }

  @ApiResponse({ type: CommentRdo, status: HttpStatus.OK, description: 'Comment found.' })
  @Get(':id')
  public async show(@Param('id', MongoIdValidationPipe) id: string) {
    const comment = await this.commentService.findById(id);
    return fillDto(CommentRdo, comment.toPOJO());
  }

  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Comment deleted.' })
  @Delete(':id')
  public async delete(@Param('id', MongoIdValidationPipe) id: string) {
    await this.commentService.delete(id);
  }
}
