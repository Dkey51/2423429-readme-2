import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaClientModule } from '@project/shared/blog/models';
import { BlogPostModule } from './blog-post/blog-post.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: 'apps/blog/.env',
    }),
    PrismaClientModule,
    BlogPostModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
