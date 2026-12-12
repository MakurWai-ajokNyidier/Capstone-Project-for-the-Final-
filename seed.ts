import {
  PrismaClient,
  UserRole
} from '@prisma/client';

import * as bcrypt from 'bcrypt';

import 'dotenv/config';

const prisma = new PrismaClient();

async function main() {

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('Admin credentials are missing');
  }

  const hashedPassword = await bcrypt.hash(
    password,
    12
  );

  await prisma.user.upsert({

    where: { email },

    update: {},

    create: {

      fullName:
        process.env.ADMIN_NAME || 'Administrator',

      email,

      password: hashedPassword,

      role: UserRole.ADMIN

    }

  });

  console.log('Administrator account created');
}

main()

  .catch(error => {
    console.error(error);
    process.exit(1);
  })

  .finally(async () => {
    await prisma.$disconnect();
  });