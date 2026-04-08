import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../PrismaApp/generated/prisma/client";
import pg from "pg";

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });


const tagsData = [
  { name: "Разработка", slug: "development" },
  { name: "Маркетинг", slug: "marketing" },
  { name: "Дизайн", slug: "design" },
  { name: "SMM", slug: "smm" },
  { name: "Копирайтинг", slug: "copywriting" },
];

async function main() {
  console.log("Starting seed...");

  for (const tagData of tagsData) {
    // 1. Создаем или находим тег
    const tag = await prisma.tag.upsert({
      where: { slug: tagData.slug },
      update: {},
      create: tagData,
    });

    // 2. Создаем пост для этого тега, если его еще нет (проверяем по slug)
    const postSlug = `post-for-${tag.slug}`;
    await prisma.post.upsert({
      where: { slug: postSlug },
      update: {},
      create: {
        title: `Как преуспеть в сфере ${tag.name}`,
        slug: postSlug,
        excerpt: `Это краткое описание статьи о том, как развиваться и достигать высот в направлении ${tag.name}. Мы подготовили для вас лучшие советы.`,
        content: `Здесь находится полный текст статьи про ${tag.name}. В современном мире важно постоянно учиться и применять новые знания на практике. Мы надеемся, что этот материал будет вам полезен.`,
        published: true,
        views: Math.floor(Math.random() * 1000), // Случайное кол-во просмотров для красоты
        tags: {
          connect: { id: tag.id },
        },
      },
    });

    console.log(`- Created/Updated tag: ${tag.name} and its post.`);
  }

  console.log("Seed finished successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
