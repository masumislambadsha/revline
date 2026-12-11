import { existsSync } from "node:fs";
import { join } from "node:path";
import { cwd } from "node:process";
import { Document } from "langchain";
import type { Car } from "../../prisma/generated/prisma/client";
import { prisma } from "../lib/db";
import { vectorDB } from "../lib/vectorDB";

export function carToDocument(car: Car) {
  return new Document({
    pageContent: `
    ${car.year} ${car.name}
    Body type: ${car.bodyType}
    Fuel type: ${car.fuelType}
    Price: $${car.price}
    Overview: ${car.description}
    Features: ${car.features}
    `.trim(),
    metadata: {
      type: "profile",
      carId: car.id,
      bodyType: car.bodyType,
    },
  });
}

export function vectorIndexExists(): boolean {
  return existsSync(join(cwd(), "lancedb", "cars.lance"));
}

export async function buildVectorIndex(): Promise<number> {
  const cars = await prisma.car.findMany();
  const documents = cars.map(carToDocument);

  if (documents.length > 0) {
    await vectorDB.addDocuments(documents);
  }

  return documents.length;
}
