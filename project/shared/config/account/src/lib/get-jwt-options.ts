import { ConfigService } from '@nestjs/config';
import { JwtModuleAsyncOptions, JwtModuleOptions } from '@nestjs/jwt';

export async function getJwtOptions(configService: ConfigService): Promise<JwtModuleOptions> {
  return {
    secret: configService.getOrThrow<string>('jwt.accessTokenSecret'),
    signOptions: {
      expiresIn: configService.getOrThrow<string>('jwt.accessTokenExpiresIn'),
      algorithm: 'HS256',
    },
  };
}

export function getJwtAsyncOptions(): JwtModuleAsyncOptions {
  return {
    useFactory: getJwtOptions,
    inject: [ConfigService],
  };
}
