import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ProductService } from "../api/ProductService";

export const useSaveProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, formData }: { id?: number; formData: FormData }) => {
            if (id) {
                return await ProductService.update(id, formData);
            } else {
                return await ProductService.create(formData);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
        }
    });
}