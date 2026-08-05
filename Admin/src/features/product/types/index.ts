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

export interface PagedResult<T> {
    items: T[];
    totalCount: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasPrevious: boolean;
    hasNext: boolean;
} 

export interface GetProductsParams {
    search?: string;
    categoryId?: number;
    page: number;
    pageSize: number;
}