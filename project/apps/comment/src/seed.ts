import { connect, disconnect, model } from 'mongoose';

import { getMongoConnectionString } from '@project/shared/helpers';
import { CommentModel, CommentSchema } from './app/comment.model';

const FIRST_POST_UUID = 'a1e9f4b2-6f7a-4c4d-9b0e-2d3a5c6f8e01';
const SECOND_POST_UUID = 'b2e9f4c3-7f7b-4d5e-9c1f-3e4b6d7f9e02';

const FIRST_USER_ID = '658170cbb954e9f5b905ccf4';
const SECOND_USER_ID = '6581762309c030b503e30512';

function getComments() {
  return [
    {
      postId: FIRST_POST_UUID,
      userId: FIRST_USER_ID,
      message: 'Отличный пост! Очень полезно, спасибо.',
    },
    {
      postId: SECOND_POST_UUID,
      userId: SECOND_USER_ID,
      message: 'Спасибо, добавил в закладки.',
    },
    {
      postId: FIRST_POST_UUID,
      userId: SECOND_USER_ID,
      message: 'Не совсем согласен со вторым пунктом.',
    },
  ];
}

async function seedDb() {
  await connect(
    getMongoConnectionString({
      username: process.env.MONGO_USER || 'admin',
      password: process.env.MONGO_PASSWORD || 'test',
      host: process.env.MONGO_HOST || 'localhost',
      port: process.env.MONGO_PORT || '27020',
      databaseName: process.env.MONGO_DB || 'comment',
      authDatabase: process.env.MONGO_AUTH_BASE || 'admin',
    }),
  );

  const commentModel = model(CommentModel.name, CommentSchema);
  const mockComments = getComments();
  for (const comment of mockComments) {
    await commentModel.updateOne(
      {
        postId: comment.postId,
        userId: comment.userId,
        message: comment.message,
      },
      { $set: comment },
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
