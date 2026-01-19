import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MenuItem } from "@/types/database";
import { toast } from "sonner";

export function useMenuItems(categoryId: string | undefined) {
  const queryClient = useQueryClient();

  const { data: menuItems = [], isLoading, error } = useQuery({
    queryKey: ["menu-items", categoryId],
    queryFn: async () => {
      if (!categoryId) return [];
      
      const { data, error } = await supabase
        .from("menu_items")
        .select("*")
        .eq("category_id", categoryId)
        .order("display_order", { ascending: true });

      if (error) throw error;
      return data as MenuItem[];
    },
    enabled: !!categoryId,
  });

  const createMenuItem = useMutation({
    mutationFn: async (data: Partial<MenuItem>) => {
      if (!categoryId) throw new Error("No category selected");

      const maxOrder = menuItems.reduce((max, item) => Math.max(max, item.display_order), -1);
      
      const { data: newItem, error } = await supabase
        .from("menu_items")
        .insert({
          category_id: categoryId,
          title: data.title || "New Item",
          description: data.description,
          price: data.price || 0,
          image_url: data.image_url,
          is_available: data.is_available ?? true,
          tags: data.tags || [],
          dietary_info: data.dietary_info || [],
          spice_level: data.spice_level || 0,
          display_order: maxOrder + 1,
        })
        .select()
        .single();

      if (error) throw error;
      return newItem as MenuItem;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-items", categoryId] });
      toast.success("Menu item created successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to create menu item: ${error.message}`);
    },
  });

  const updateMenuItem = useMutation({
    mutationFn: async ({ id, ...data }: Partial<MenuItem> & { id: string }) => {
      const { data: updated, error } = await supabase
        .from("menu_items")
        .update({
          title: data.title,
          description: data.description,
          price: data.price,
          image_url: data.image_url,
          is_available: data.is_available,
          tags: data.tags,
          dietary_info: data.dietary_info,
          spice_level: data.spice_level,
          display_order: data.display_order,
        })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return updated as MenuItem;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-items", categoryId] });
      toast.success("Menu item updated successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to update menu item: ${error.message}`);
    },
  });

  const deleteMenuItem = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("menu_items")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-items", categoryId] });
      toast.success("Menu item deleted successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to delete menu item: ${error.message}`);
    },
  });

  return {
    menuItems,
    isLoading,
    error,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
  };
}
