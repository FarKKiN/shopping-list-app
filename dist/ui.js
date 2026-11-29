export function requireElement(selector) {
    const el = document.querySelector(selector);
    if (!el)
        throw new Error(`Элемент ${selector} не найден`);
    return el;
}
export const form = requireElement("#product-form");
export const nameInput = requireElement("#name-input");
export const priceInput = requireElement("#price-input");
export const searchInput = requireElement("#search-input");
export const statusMessage = requireElement("#status-message");
export const productList = requireElement("#product-list");
export function renderProducts(products, onDelete, onUpdatePrice) {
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
