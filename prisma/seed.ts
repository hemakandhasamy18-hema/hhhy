import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding FinFam PostgreSQL database...");

  // Create Family
  const family = await prisma.family.create({
    data: {
      id: "fam_sharma_01",
      name: "The Sharma Family",
      currency: "INR",
      totalBudget: 160000,
    },
  });

  // Create Users & Members
  const rajesh = await prisma.user.create({
    data: {
      id: "usr_rajesh",
      name: "Rajesh Sharma",
      email: "rajesh.sharma@finfam.ai",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      role: "ADMIN",
    },
  });

  await prisma.familyMember.create({
    data: {
      familyId: family.id,
      userId: rajesh.id,
      role: "ADMIN",
      monthlyBudget: 60000,
      balance: 128500,
    },
  });

  console.log("✅ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
