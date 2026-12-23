import { plainToInstance } from 'class-transformer';
import { registerAs } from '@nestjs/config';
import { IsNumber, IsString, Max, Min, validateOrReject } from 'class-validator';

const DEFAULT_RABBIT_PORT = 5672;

export class RabbitConfiguration {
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

  public async validate(): Promise<void> {
    await validateOrReject(this);
  }
}

async function getRabbitConfig(): Promise<RabbitConfiguration> {
  const config = plainToInstance(RabbitConfiguration, {
    host: process.env.RABBIT_HOST,
    password: process.env.RABBIT_PASSWORD,
    port: process.env.RABBIT_PORT ? parseInt(process.env.RABBIT_PORT, 10) : DEFAULT_RABBIT_PORT,
    user: process.env.RABBIT_USER,
    queue: process.env.RABBIT_QUEUE,
    exchange: process.env.RABBIT_EXCHANGE,
  });

  await config.validate();
  return config;
}

export default registerAs('rabbit', async () => getRabbitConfig());
