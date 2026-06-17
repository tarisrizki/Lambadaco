import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@test.com" },
    update: {},
    create: {
      email: "admin@test.com",
      name: "Admin User",
      role: "ADMIN",
      plan: "TEAM",
      credits: 1000,
      totalCredits: 1000,
      workspaces: {
        create: { name: "My Workspace", slug: "my-workspace" },
      },
    },
  });
  console.log("Seeded:", admin.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
