export interface Product {
  id: string;
  name: string;
  price: number;
}

export type NewProduct = Omit<Product, "id">;

export interface ShoppingListItem {
  id: number;
  product: Product;
  quantity: number;
}