import { prisma } from "../src/lib/db";
import { buildVectorIndex } from "../src/services/vectorIndex";

try {
  const count = await buildVectorIndex();
  console.log(`Vector index updated (${count} documents).`);
} catch (err) {
  console.error(err);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}
