import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';

@Injectable()
export class HttpService {
  constructor(private readonly configService: ConfigService) {}

  public async request<T>(serviceKey: string, path: string, config?: AxiosRequestConfig): Promise<T> {
    const baseUrl = this.configService.getOrThrow<string>(serviceKey);

    try {
      const { data } = await axios.request<T>({
        url: `${baseUrl}${path}`,
        ...config,
      });
      return data;
    } catch (error) {
      const axiosError = error as AxiosError;
      if (axiosError.response) {
        const responseData = axiosError.response.data as { message?: string | string[] };
        throw new HttpException(
          responseData?.message ?? 'Upstream service error',
          axiosError.response.status,
        );
      }
      throw new HttpException('Upstream service unavailable', HttpStatus.BAD_GATEWAY);
    }
  }
}
