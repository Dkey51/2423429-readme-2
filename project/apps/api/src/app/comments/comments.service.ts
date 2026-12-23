import { Injectable } from '@nestjs/common';

import { HttpService } from '../http/http.service';
import { CreateCommentDto } from '../dto/create-comment.dto';

const COMMENT_KEY = 'gateway.commentServiceUrl';

@Injectable()
export class CommentsService {
  constructor(private readonly httpService: HttpService) {}

  public async getCommentsByPost(postId: string) {
    return this.httpService.request(COMMENT_KEY, '/api/comments', {
      params: { postId },
    });
  }

  public async createComment(postId: string, dto: CreateCommentDto, userId: string) {
    return this.httpService.request(COMMENT_KEY, '/api/comments', {
      method: 'POST',
      data: { ...dto, postId, userId },
    });
  }
}
