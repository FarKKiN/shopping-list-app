import { Product } from "./interfaces.js";

export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;

  return (
    (typeof item.id === "string" || typeof item.id === "number") &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0
  );
}

export function parseProduct(data: unknown): Product {
  if (!isProduct(data)) {
    throw new Error("Сервер вернул данные неожиданного формата");
  }
  return {
    ...data,
    id: String(data.id),
  };
}

export function parseProducts(data: unknown): Product[] {
  if (!Array.isArray(data)) {
    throw new Error("Сервер вернул данные неожиданного формата");
  }
  return data.map(parseProduct);
}
