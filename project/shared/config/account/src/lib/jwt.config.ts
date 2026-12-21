import { plainToInstance } from 'class-transformer';
import { registerAs } from '@nestjs/config';
import { IsString, validateOrReject } from 'class-validator';

const DEFAULT_JWT_ACCESS_TOKEN_EXPIRES_IN = '15m';
const DEFAULT_JWT_REFRESH_TOKEN_EXPIRES_IN = '7d';

export class JWTConfiguration {
  @IsString()
  public accessTokenSecret: string;

  @IsString()
  public accessTokenExpiresIn: string;

  @IsString()
  public refreshTokenSecret: string;

  @IsString()
  public refreshTokenExpiresIn: string;

  public async validate(): Promise<void> {
    await validateOrReject(this);
  }
}

async function getJwtConfig(): Promise<JWTConfiguration> {
  const config = plainToInstance(JWTConfiguration, {
    accessTokenSecret: process.env.JWT_ACCESS_TOKEN_SECRET,
    accessTokenExpiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN || DEFAULT_JWT_ACCESS_TOKEN_EXPIRES_IN,
    refreshTokenSecret: process.env.JWT_REFRESH_TOKEN_SECRET,
    refreshTokenExpiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN || DEFAULT_JWT_REFRESH_TOKEN_EXPIRES_IN,
  });

  await config.validate();
  return config;
}

export default registerAs('jwt', async () => getJwtConfig());
