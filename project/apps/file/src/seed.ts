import { connect, disconnect, model } from 'mongoose';

import { getMongoConnectionString } from '@project/shared/helpers';
import { FileModel, FileSchema } from './app/file.model';

function getFiles() {
  return [
    {
      originalName: 'avatar.png',
      size: 12845,
      mimetype: 'image/png',
      path: '/uploads/avatar.png',
    },
    {
      originalName: 'photo.jpg',
      size: 230011,
      mimetype: 'image/jpeg',
      path: '/uploads/photo.jpg',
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
      databaseName: process.env.MONGO_DB || 'file',
      authDatabase: process.env.MONGO_AUTH_BASE || 'admin',
    }),
  );

  const fileModel = model(FileModel.name, FileSchema);
  const mockFiles = getFiles();
  for (const file of mockFiles) {
    await fileModel.updateOne(
      { originalName: file.originalName },
      { $set: file },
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
