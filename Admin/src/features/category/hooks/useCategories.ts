import { useQuery } from "@tanstack/react-query";
import { CategoryService } from "../api/CategoryService";

export const useCategories = (enabled: boolean) => {
    return useQuery({
        queryKey: ["categories"],
        queryFn: async () => {
            const response = await CategoryService.getAll();
            return response.data.map((cat: { id: number; name: string }) => ({
                value: cat.id,
                label: cat.name,
            }));
        },
        enabled,
        staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    });
}