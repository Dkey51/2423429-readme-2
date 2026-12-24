import { Injectable } from '@nestjs/common';

import { HttpService } from '../http/http.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';

const USER_KEY = 'gateway.userServiceUrl';

@Injectable()
export class AuthService {
  constructor(private readonly httpService: HttpService) {}

  public async register(dto: CreateUserDto) {
    return this.httpService.request(USER_KEY, '/api/auth/register', {
      method: 'POST',
      data: dto,
    });
  }

  public async login(dto: LoginUserDto) {
    return this.httpService.request(USER_KEY, '/api/auth/login', {
      method: 'POST',
      data: dto,
    });
  }

  public async getUser(id: string, authorization?: string) {
    return this.httpService.request(USER_KEY, `/api/auth/${id}`, {
      headers: authorization ? { Authorization: authorization } : undefined,
    });
  }
}
