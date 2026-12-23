import { plainToInstance, Type } from 'class-transformer';
import { registerAs } from '@nestjs/config';
import { IsNumber, IsString, Max, Min, ValidateNested, validateOrReject } from 'class-validator';

const DEFAULT_PORT = 3002;
const DEFAULT_MONGO_PORT = 27020;
const DEFAULT_RABBIT_PORT = 5672;
const DEFAULT_SMTP_PORT = 8025;

export class NotifyDbConfiguration {
  @IsString()
  public host: string;

  @IsNumber()
  @Min(0)
  @Max(65535)
  public port: number;

  @IsString()
  public user: string;

  @IsString()
  public name: string;

  @IsString()
  public password: string;

  @IsString()
  public authBase: string;
}

export class NotifyRabbitConfiguration {
  @IsString()
  public host: string;

  @IsString()
  public password: string;

  @IsNumber()
  @Min(0)
  @Max(65535)
  public port: number;

  @IsString()
  public user: string;

  @IsString()
  public queue: string;

  @IsString()
  public exchange: string;
}

export class NotifyMailConfiguration {
  @IsString()
  public host: string;

  @IsNumber()
  @Min(0)
  @Max(65535)
  public port: number;

  @IsString()
  public user: string;

  @IsString()
  public password: string;

  @IsString()
  public from: string;
}

export class NotifyConfiguration {
  @IsNumber()
  @Min(0)
  @Max(65535)
  public port: number;

  @ValidateNested()
  @Type(() => NotifyDbConfiguration)
  public db: NotifyDbConfiguration;

  @ValidateNested()
  @Type(() => NotifyRabbitConfiguration)
  public rabbit: NotifyRabbitConfiguration;

  @ValidateNested()
  @Type(() => NotifyMailConfiguration)
  public mail: NotifyMailConfiguration;

  public async validate(): Promise<void> {
    await validateOrReject(this);
  }
}

async function getNotifyConfig(): Promise<NotifyConfiguration> {
  const config = plainToInstance(NotifyConfiguration, {
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : DEFAULT_PORT,
    db: {
      host: process.env.MONGO_HOST,
      port: process.env.MONGO_PORT ? parseInt(process.env.MONGO_PORT, 10) : DEFAULT_MONGO_PORT,
      user: process.env.MONGO_USER,
      name: process.env.MONGO_DB,
      password: process.env.MONGO_PASSWORD,
      authBase: process.env.MONGO_AUTH_BASE,
    },
    rabbit: {
      host: process.env.RABBIT_HOST,
      password: process.env.RABBIT_PASSWORD,
      port: process.env.RABBIT_PORT ? parseInt(process.env.RABBIT_PORT, 10) : DEFAULT_RABBIT_PORT,
      user: process.env.RABBIT_USER,
      queue: process.env.RABBIT_QUEUE,
      exchange: process.env.RABBIT_EXCHANGE,
    },
    mail: {
      host: process.env.MAIL_SMTP_HOST,
      port: process.env.MAIL_SMTP_PORT ? parseInt(process.env.MAIL_SMTP_PORT, 10) : DEFAULT_SMTP_PORT,
      user: process.env.MAIL_USER_NAME,
      password: process.env.MAIL_USER_PASSWORD,
      from: process.env.MAIL_FROM,
    },
  });

  await config.validate();
  return config;
}

export default registerAs('application', async () => getNotifyConfig());
