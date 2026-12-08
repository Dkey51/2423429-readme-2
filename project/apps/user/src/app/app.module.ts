import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthenticationModule } from './authentication/authentication.module';
import { BlogUserModule } from './blog-user/blog-user.module';
import { ConfigMongoModule, getMongooseOptions } from '@project/shared/config/mongo';

@Module({
  imports: [
    AuthenticationModule,
    BlogUserModule,
    ConfigMongoModule,
    MongooseModule.forRootAsync(getMongooseOptions()),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
