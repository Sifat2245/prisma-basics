import { prisma } from "./lib/prisma";

async function run() {
  //create
  const createUser = await prisma.user.create({
    data: {
      email: "user1@gmail.com",
      name: "sifat",
    },
  });

  const createPost = await prisma.post.create({
    data: {
      title: "1",
      content: "testing",
      authorId: 1,
    },
  });

  //find by query
  const findUser = await prisma.user.findUnique({
    where: { email: "user1@gmail.com" },
  });
  // By unique field
  const user = await prisma.user.findUnique({
    where: { email: "user1@gmail.com" },
  });
  const userSelect = await prisma.user.findUnique({
    where: { email: "emma@prisma.io" },
    select: { email: true, name: true },
  });

  const users = await prisma.user.findMany({
    include: { posts: true },
  });

  //update
  const updateUser = await prisma.user.update({
    where: { email: "user1@gmail.com" },
    data: { name: "Viola the Magnificent" },
  });
}

run();
