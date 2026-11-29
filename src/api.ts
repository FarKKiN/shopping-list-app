import { NewProduct, Product } from "./interfaces.js";
import { parseProduct, parseProducts } from "./parse.js";

const API_URL = "http://localhost:3001/products";

async function request(url: string, init?: RequestInit): Promise<unknown> {
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }
  return response.json();
}

// READ
export async function fetchProducts(): Promise<Product[]> {
  return parseProducts(await request(API_URL));
}

// CREATE
export async function createProductOnServer(product: NewProduct): Promise<Product> {
  const data = await request(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return parseProduct(data);
}

// UPDATE
export async function updateProductOnServer(
  id: string,
  patch: Partial<NewProduct>
): Promise<Product> {
  const data = await request(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  return parseProduct(data);
}

// DELETE
export async function deleteProductOnServer(id: string): Promise<void> {
  await request(`${API_URL}/${id}`, { method: "DELETE" });
}
