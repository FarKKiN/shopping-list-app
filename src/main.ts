import {
  fetchProducts,
  createProductOnServer,
  updateProductOnServer,
  deleteProductOnServer,
} from "./api.js";

const form = document.querySelector<HTMLFormElement>("#product-form")!;
const nameInput = document.querySelector<HTMLInputElement>("#name-input")!;
const priceInput = document.querySelector<HTMLInputElement>("#price-input")!;
const list = document.querySelector<HTMLUListElement>("#product-list")!;

// READ: загрузка и отображение товаров из db.json
async function render(): Promise<void> {
  const products = await fetchProducts();
  list.innerHTML = "";

  for (const item of products) {
    const li = document.createElement("li");
    li.textContent = `${item.name} — $${item.price} `;

    // Поле для ввода новой цены
    const newPriceInput = document.createElement("input");
    newPriceInput.type = "number";
    newPriceInput.step = "0.01";
    newPriceInput.min = "0";
    newPriceInput.placeholder = "Новая цена";
    newPriceInput.style.width = "90px";

    // UPDATE: сохранение новой цены в db.json
    const updateBtn = document.createElement("button");
    updateBtn.textContent = "Обновить цену";
    updateBtn.onclick = async () => {
      const value = Number(newPriceInput.value);
      if (newPriceInput.value !== "" && Number.isFinite(value) && value >= 0) {
        await updateProductOnServer(item.id, { price: value });
        await render();
      }
    };

    // DELETE: удаление товара из db.json
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    deleteBtn.onclick = async () => {
      await deleteProductOnServer(item.id);
      await render();
    };

    li.append(newPriceInput, updateBtn, deleteBtn);
    list.append(li);
  }
}

// CREATE: добавление нового товара в db.json
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  await createProductOnServer({
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
  });
  form.reset();
  await render();
});

void render();
