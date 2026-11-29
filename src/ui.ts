import { Product } from "./interfaces.js";

export function requireElement<T extends HTMLElement>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Элемент ${selector} не найден`);
  return el;
}

export const form = requireElement<HTMLFormElement>("#product-form");
export const nameInput = requireElement<HTMLInputElement>("#name-input");
export const priceInput = requireElement<HTMLInputElement>("#price-input");
export const searchInput = requireElement<HTMLInputElement>("#search-input");
export const statusMessage = requireElement<HTMLParagraphElement>("#status-message");
export const productList = requireElement<HTMLDivElement>("#product-list");

export function renderProducts(
  products: Product[],
  onDelete: (id: string) => void,
  onUpdatePrice: (id: string, newPrice: number) => void
): void {
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.textContent = "Список пуст.";
    return;
  }

  for (const item of products) {
    const card = document.createElement("div");
    card.className = "card";

    const info = document.createElement("span");
    info.textContent = `${item.name} — ${item.price} ₽ `;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Изменить цену";
    editBtn.onclick = () => {
      const input = prompt(`Новая цена для "${item.name}":`, String(item.price));
      if (input !== null) {
        const parsed = Number(input);
        if (Number.isFinite(parsed) && parsed >= 0) {
          onUpdatePrice(item.id, parsed);
        }
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    deleteBtn.onclick = () => onDelete(item.id);

    card.append(info, editBtn, deleteBtn);
    productList.append(card);
  }
}
