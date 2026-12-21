import { Types, connect, disconnect, model } from 'mongoose';

import { getMongoConnectionString } from '@project/shared/helpers';
import { BlogUserModel, BlogUserSchema } from './app/blog-user/blog-user.model';

const FIRST_USER_ID = '658170cbb954e9f5b905ccf4';
const SECOND_USER_ID = '6581762309c030b503e30512';

function getUsers() {
  return [
    {
      id: FIRST_USER_ID,
      email: 'user1@readme.local',
      firstname: 'Кирилл',
      lastname: 'Астрамович',
      passwordHash: 'user1-password-hash',
      avatar: '',
    },
    {
      id: SECOND_USER_ID,
      email: 'user2@readme.local',
      firstname: 'Семён',
      lastname: 'Якушев',
      passwordHash: 'user2-password-hash',
      avatar: '',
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
      databaseName: process.env.MONGO_DB || 'readme',
      authDatabase: process.env.MONGO_AUTH_BASE || 'admin',
    }),
  );

  const blogUserModel = model(BlogUserModel.name, BlogUserSchema);
  const mockUsers = getUsers();
  for (const user of mockUsers) {
    await blogUserModel.updateOne(
      { email: user.email },
      {
        $set: {
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          passwordHash: user.passwordHash,
          avatar: user.avatar,
        },
        $setOnInsert: { _id: new Types.ObjectId(user.id) },
      },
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
