export interface Product {
    id: number;
    name: string;
    price: number;
    stockQuantity: number;
    description: string; // JSON
    imageUrl: string;
    categoryId: number;
    categoryName?: string;
    createdDate: string;
    updatedDate: string;
}