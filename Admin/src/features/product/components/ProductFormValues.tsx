import type { SpecField } from "../../../components/common/SpecField";

export interface ProductFormValues {
    name: string;
    price: number;
    stockQuantity: number;
    imageUrl: string;
    categoryId?: number;
    specFields: SpecField[]; 
}

