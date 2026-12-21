import { connect, disconnect, model } from 'mongoose';

import { getMongoConnectionString } from '@project/shared/helpers';
import { LikeModel, LikeSchema } from './app/like.model';

const FIRST_POST_UUID = 'a1e9f4b2-6f7a-4c4d-9b0e-2d3a5c6f8e01';
const SECOND_POST_UUID = 'b2e9f4c3-7f7b-4d5e-9c1f-3e4b6d7f9e02';

const FIRST_USER_ID = '658170cbb954e9f5b905ccf4';
const SECOND_USER_ID = '6581762309c030b503e30512';

function getLikes() {
  return [
    { postId: FIRST_POST_UUID, userId: FIRST_USER_ID },
    { postId: SECOND_POST_UUID, userId: SECOND_USER_ID },
    { postId: FIRST_POST_UUID, userId: SECOND_USER_ID },
  ];
}

async function seedDb() {
  await connect(
    getMongoConnectionString({
      username: process.env.MONGO_USER || 'admin',
      password: process.env.MONGO_PASSWORD || 'test',
      host: process.env.MONGO_HOST || 'localhost',
      port: process.env.MONGO_PORT || '27020',
      databaseName: process.env.MONGO_DB || 'like',
      authDatabase: process.env.MONGO_AUTH_BASE || 'admin',
    }),
  );

  const likeModel = model(LikeModel.name, LikeSchema);
  const mockLikes = getLikes();
  for (const like of mockLikes) {
    await likeModel.updateOne(
      { postId: like.postId, userId: like.userId },
      { $set: like },
      { upsert: true },
    );
  }

  console.info('🤘️ Database was filled');
  await disconnect();
}

async function bootstrap() {
  try {
    await seedDb();
    globalThis.process.exit(0);
  } catch (error: unknown) {
    console.error(error);
    globalThis.process.exit(1);
  }
}

bootstrap();
