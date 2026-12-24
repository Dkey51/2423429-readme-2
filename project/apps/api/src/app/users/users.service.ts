import { Injectable } from '@nestjs/common';

import { HttpService } from '../http/http.service';

const USER_KEY = 'gateway.userServiceUrl';

@Injectable()
export class UsersService {
  constructor(private readonly httpService: HttpService) {}

  public async getUser(id: string) {
    return this.httpService.request(USER_KEY, `/api/users/${id}`);
  }
}
