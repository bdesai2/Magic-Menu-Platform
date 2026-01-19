import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Restaurant, CategoryWithItems } from "@/types/database";

export function usePublicMenu(slug?: string) {
  const { data: restaurant, isLoading: isLoadingRestaurant, error: restaurantError } = useQuery({
    queryKey: ["public-restaurant", slug],
    queryFn: async () => {
      let query = supabase
        .from("restaurants")
        .select("*")
        .eq("is_active", true);

      if (slug) {
        query = query.eq("slug", slug);
      }
      
      const { data, error } = await query.limit(1).maybeSingle();

      if (error) throw error;
      return data as Restaurant | null;
    },
  });

  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ["public-categories", restaurant?.id],
    queryFn: async () => {
      if (!restaurant?.id) return [];
      
      const { data: categoriesData, error: categoriesError } = await supabase
        .from("categories")
        .select("*")
        .eq("restaurant_id", restaurant.id)
        .eq("is_active", true)
        .order("display_order", { ascending: true });

      if (categoriesError) throw categoriesError;

      // Fetch all menu items for these categories
      const categoryIds = categoriesData.map(c => c.id);
      if (categoryIds.length === 0) return [];

      const { data: itemsData, error: itemsError } = await supabase
        .from("menu_items")
        .select("*")
        .in("category_id", categoryIds)
        .order("display_order", { ascending: true });

      if (itemsError) throw itemsError;

      // Map items to categories
      const categoriesWithItems: CategoryWithItems[] = categoriesData.map(category => ({
        ...category,
        items: itemsData.filter(item => item.category_id === category.id),
      }));

      return categoriesWithItems;
    },
    enabled: !!restaurant?.id,
  });

  return {
    restaurant,
    categories,
    isLoading: isLoadingRestaurant || isLoadingCategories,
    error: restaurantError,
  };
}
