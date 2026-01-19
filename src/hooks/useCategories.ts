import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Category } from "@/types/database";
import { toast } from "sonner";

export function useCategories(restaurantId: string | undefined) {
  const queryClient = useQueryClient();

  const { data: categories = [], isLoading, error } = useQuery({
    queryKey: ["categories", restaurantId],
    queryFn: async () => {
      if (!restaurantId) return [];
      
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("restaurant_id", restaurantId)
        .order("display_order", { ascending: true });

      if (error) throw error;
      return data as Category[];
    },
    enabled: !!restaurantId,
  });

  const createCategory = useMutation({
    mutationFn: async (data: { name: string; description?: string }) => {
      if (!restaurantId) throw new Error("No restaurant found");

      const maxOrder = categories.reduce((max, cat) => Math.max(max, cat.display_order), -1);
      
      const { data: newCategory, error } = await supabase
        .from("categories")
        .insert({
          restaurant_id: restaurantId,
          name: data.name,
          description: data.description,
          display_order: maxOrder + 1,
        })
        .select()
        .single();

      if (error) throw error;
      return newCategory as Category;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories", restaurantId] });
      toast.success("Category created successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to create category: ${error.message}`);
    },
  });

  const updateCategory = useMutation({
    mutationFn: async ({ id, ...data }: Partial<Category> & { id: string }) => {
      const { data: updated, error } = await supabase
        .from("categories")
        .update({
          name: data.name,
          description: data.description,
          display_order: data.display_order,
          is_active: data.is_active,
        })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return updated as Category;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories", restaurantId] });
      toast.success("Category updated successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to update category: ${error.message}`);
    },
  });

  const deleteCategory = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories", restaurantId] });
      toast.success("Category deleted successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to delete category: ${error.message}`);
    },
  });

  return {
    categories,
    isLoading,
    error,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}
