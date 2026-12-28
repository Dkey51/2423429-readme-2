import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import FormData from 'form-data';

import { HttpService } from '../http/http.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';
import { ChangePasswordDto } from '../dto/change-password.dto';

const USER_KEY = 'gateway.userServiceUrl';

@Injectable()
export class AuthService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  public async register(dto: CreateUserDto, avatar?: Express.Multer.File) {
    if (!avatar) {
      return this.httpService.request(USER_KEY, '/api/auth/register', {
        method: 'POST',
        data: dto,
      });
    }

    const baseUrl = this.configService.getOrThrow<string>(USER_KEY);
    const form = new FormData();
    form.append('email', dto.email);
    form.append('firstname', dto.firstname);
    form.append('lastname', dto.lastname);
    form.append('password', dto.password);
    form.append('avatar', avatar.buffer, {
      filename: avatar.originalname,
      contentType: avatar.mimetype,
    });

    try {
      const { data } = await axios.post(`${baseUrl}/api/auth/register`, form, {
        headers: form.getHeaders(),
      });
      return data;
    } catch (error) {
      const status = error?.response?.status ?? HttpStatus.BAD_GATEWAY;
      const message = error?.response?.data?.message ?? 'User registration failed';
      throw new HttpException(message, status);
    }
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

  public async changePassword(dto: ChangePasswordDto, authorization?: string) {
    return this.httpService.request(USER_KEY, '/api/auth/password', {
      method: 'POST',
      data: dto,
      headers: authorization ? { Authorization: authorization } : undefined,
    });
  }
}
