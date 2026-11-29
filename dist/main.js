var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { fetchProducts, createProductOnServer, updateProductOnServer, deleteProductOnServer, } from "./api.js";
const form = document.querySelector("#product-form");
const nameInput = document.querySelector("#name-input");
const priceInput = document.querySelector("#price-input");
const list = document.querySelector("#product-list");
// READ: загрузка и отображение товаров из db.json
function render() {
    return __awaiter(this, void 0, void 0, function* () {
        const products = yield fetchProducts();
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
            updateBtn.onclick = () => __awaiter(this, void 0, void 0, function* () {
                const value = Number(newPriceInput.value);
                if (newPriceInput.value !== "" && Number.isFinite(value) && value >= 0) {
                    yield updateProductOnServer(item.id, { price: value });
                    yield render();
                }
            });
            // DELETE: удаление товара из db.json
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Удалить";
            deleteBtn.onclick = () => __awaiter(this, void 0, void 0, function* () {
                yield deleteProductOnServer(item.id);
                yield render();
            });
            li.append(newPriceInput, updateBtn, deleteBtn);
            list.append(li);
        }
    });
}
// CREATE: добавление нового товара в db.json
form.addEventListener("submit", (e) => __awaiter(void 0, void 0, void 0, function* () {
    e.preventDefault();
    yield createProductOnServer({
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
    });
    form.reset();
    yield render();
}));
void render();
