import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const unitKeuangan = await prisma.unit.create({
    data: { name: "UNIT KEUANGAN" },
  });

  const unitSdm = await prisma.unit.create({
    data: { name: "UNIT SDM" },
  });

  const unitUmum = await prisma.unit.create({
    data: { name: "UNIT UMUM" },
  });

  await prisma.room.createMany({
    data: [
      { name: "Ruang Prambanan", capacity: 10, unitId: unitKeuangan.id },
      { name: "Ruang Borobudur", capacity: 20, unitId: unitKeuangan.id },
      { name: "Ruang Prambanan", capacity: 10, unitId: unitSdm.id },
      { name: "Ruang Komodo", capacity: 15, unitId: unitSdm.id },
      { name: "Ruang Senayan", capacity: 50, unitId: unitUmum.id },
    ],
  });

  console.log("Seed completed: Units and Rooms created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
