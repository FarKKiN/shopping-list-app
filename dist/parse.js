export function isProduct(value) {
    if (typeof value !== "object" || value === null)
        return false;
    const item = value;
    return ((typeof item.id === "string" || typeof item.id === "number") &&
        typeof item.name === "string" &&
        typeof item.price === "number" &&
        Number.isFinite(item.price) &&
        item.price >= 0);
}
export function parseProduct(data) {
    if (!isProduct(data)) {
        throw new Error("Сервер вернул данные неожиданного формата");
    }
    return Object.assign(Object.assign({}, data), { id: String(data.id) });
}
export function parseProducts(data) {
    if (!Array.isArray(data)) {
        throw new Error("Сервер вернул данные неожиданного формата");
    }
    return data.map(parseProduct);
}
