import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../api/ProductService";

interface UseProductsParams {
    search: string;
    page: number;
    pageSize: number;
}

export const useProducts = ({ search, page, pageSize }: UseProductsParams) => {
    return useQuery({
        // Key trigger every time search, page, or pageSize changes
        queryKey: ["products", { search, page, pageSize }],
        queryFn: async () => {
            const response = await ProductService.getPaged({
                search: search || undefined,
                page, 
                pageSize
            });
            return response.data;
        },

        placeholderData: (previousData) => previousData
    });
}