import { getMongoConnectionString } from '@project/shared/helpers';
import { MongooseModuleAsyncOptions } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';

export function getMongooseOptions(): MongooseModuleAsyncOptions {
  return {
    useFactory: async (config: ConfigService) => ({
      uri: getMongoConnectionString({
        username: config.getOrThrow<string>('application.db.user'),
        password: config.getOrThrow<string>('application.db.password'),
        host: config.getOrThrow<string>('application.db.host'),
        port: config.getOrThrow<string>('application.db.port'),
        authDatabase: config.getOrThrow<string>('application.db.authBase'),
        databaseName: config.getOrThrow<string>('application.db.name'),
      }),
    }),
    inject: [ConfigService],
  };
}
