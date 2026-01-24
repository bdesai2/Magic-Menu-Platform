import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CategoryWithItems } from "@/types/database";

// Public restaurant type (excludes owner_id for security)
interface PublicRestaurant {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  banner_url: string | null;
  primary_color: string | null;
  currency: string | null;
  currency_symbol: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  hours_of_operation: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  twitter_url: string | null;
  is_active: boolean | null;
  created_at: string;
  updated_at: string;
}

export function usePublicMenu(slug?: string) {
  const { data: restaurant, isLoading: isLoadingRestaurant, error: restaurantError } = useQuery({
    queryKey: ["public-restaurant", slug],
    queryFn: async () => {
      // Use the public view that excludes owner_id for security
      let query = supabase
        .from("restaurants_public" as "restaurants")
        .select("*");

      if (slug) {
        query = query.eq("slug", slug);
      }
      
      const { data, error } = await query.limit(1).maybeSingle();

      if (error) throw error;
      return data as PublicRestaurant | null;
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
