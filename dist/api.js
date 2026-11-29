var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { parseProduct, parseProducts } from "./parse.js";
const API_URL = "http://localhost:3001/products";
function request(url, init) {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch(url, init);
        if (!response.ok) {
            throw new Error(`Ошибка сервера: ${response.status}`);
        }
        return response.json();
    });
}
// READ
export function fetchProducts() {
    return __awaiter(this, void 0, void 0, function* () {
        return parseProducts(yield request(API_URL));
    });
}
// CREATE
export function createProductOnServer(product) {
    return __awaiter(this, void 0, void 0, function* () {
        const data = yield request(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
        });
        return parseProduct(data);
    });
}
// UPDATE
export function updateProductOnServer(id, patch) {
    return __awaiter(this, void 0, void 0, function* () {
        const data = yield request(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(patch),
        });
        return parseProduct(data);
    });
}
// DELETE
export function deleteProductOnServer(id) {
    return __awaiter(this, void 0, void 0, function* () {
        yield request(`${API_URL}/${id}`, { method: "DELETE" });
    });
}
