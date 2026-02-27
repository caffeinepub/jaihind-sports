import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface CustomerInfo {
    name: string;
    email: string;
    address: string;
}
export interface Order {
    id: bigint;
    customerInfo: CustomerInfo;
    total: bigint;
    timestamp: Time;
    items: Array<OrderItem>;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    stockCount: bigint;
    imageUrl: string;
    category: Category;
    price: bigint;
}
export interface OrderItem {
    productId: bigint;
    quantity: bigint;
}
export enum Category {
    accessories = "accessories",
    shoes = "shoes",
    jerseys = "jerseys",
    trackSuits = "trackSuits"
}
export interface backendInterface {
    getAllOrders(): Promise<Array<Order>>;
    getAllProducts(): Promise<Array<Product>>;
    getOrder(orderId: bigint): Promise<Order | null>;
    getProduct(productId: bigint): Promise<Product | null>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    placeOrder(customerInfo: CustomerInfo, items: Array<OrderItem>): Promise<bigint>;
}
