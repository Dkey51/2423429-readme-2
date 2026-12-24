import { Injectable } from '@nestjs/common';

import { HttpService } from '../http/http.service';

const LIKE_KEY = 'gateway.likeServiceUrl';

@Injectable()
export class LikesService {
  constructor(private readonly httpService: HttpService) {}

  public async createLike(postId: string, userId: string) {
    return this.httpService.request(LIKE_KEY, '/api/likes', {
      method: 'POST',
      data: { postId, userId },
    });
  }
}
