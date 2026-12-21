import { PrismaClient } from '@prisma/client';

const FIRST_POST_UUID = 'a1e9f4b2-6f7a-4c4d-9b0e-2d3a5c6f8e01';
const SECOND_POST_UUID = 'b2e9f4c3-7f7b-4d5e-9c1f-3e4b6d7f9e02';
const THIRD_POST_UUID = 'c3e9f4d4-8f7c-4e6f-9d2f-4f5c7e8f0e03';

const FIRST_AUTHOR_ID = '658170cbb954e9f5b905ccf4';

function getPosts() {
  return [
    {
      id: FIRST_POST_UUID,
      type: 'text',
      authorId: FIRST_AUTHOR_ID,
      tags: ['books', 'reading'],
      title: 'Как выбрать книгу для отпуска',
      announceText: 'Несколько простых правил выбора отпускного чтения.',
      text: 'Отпуск — отличное время, чтобы наконец прочитать то, что давно откладывали. Начните с жанра, который вам по-настоящему интересен, и не бойтесь бросить книгу, если она не зашла.',
    },
    {
      id: SECOND_POST_UUID,
      type: 'video',
      authorId: FIRST_AUTHOR_ID,
      tags: ['video', 'nestjs'],
      title: 'Видеообзор: Nest.js и Prisma',
      videoUrl: 'https://youtube.com/watch?v=example',
    },
    {
      id: THIRD_POST_UUID,
      type: 'quote',
      authorId: FIRST_AUTHOR_ID,
      tags: ['quote'],
      quoteText: 'Лучший способ предсказать будущее — изобрести его.',
      quoteAuthor: 'Алан Кей',
    },
  ];
}

async function seedDb(prismaClient: PrismaClient) {
  const mockPosts = getPosts();
  for (const post of mockPosts) {
    await prismaClient.post.upsert({
      where: { id: post.id },
      update: {},
      create: { ...post },
    });
  }

  console.info('🤘️ Database was filled');
}

async function bootstrap() {
  const prismaClient = new PrismaClient();

  try {
    await seedDb(prismaClient);
    globalThis.process.exit(0);
  } catch (error: unknown) {
    console.error(error);
    globalThis.process.exit(1);
  } finally {
    await prismaClient.$disconnect();
  }
}

bootstrap();
