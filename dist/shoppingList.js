export class ShoppingList {
    constructor() {
        this.items = [];
    }
    addItem(product, quantity) {
        const newItem = {
            id: this.items.length + 1,
            product: product,
            quantity: quantity
        };
        this.items.push(newItem);
    }
    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
    }
    updateQuantity(id, newQuantity) {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items[index].quantity = newQuantity;
        }
    }
    getAllItems() {
        return this.items;
    }
}
