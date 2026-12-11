import app from "./app";
import { buildVectorIndex, vectorIndexExists } from "./services/vectorIndex";

async function main() {
  // Hosts with ephemeral disks (e.g. Render free tier) need the index rebuilt on boot.
  if (!vectorIndexExists()) {
    console.log("Building vector index...");
    await buildVectorIndex();
  }

  const port = Number(process.env.PORT ?? 5000);
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

main().catch((error: unknown) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
