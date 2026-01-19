import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Restaurant } from "@/types/database";
import { useAuth } from "./useAuth";
import { toast } from "sonner";

export function useRestaurant() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: restaurant, isLoading, error } = useQuery({
    queryKey: ["restaurant", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      
      const { data, error } = await supabase
        .from("restaurants")
        .select("*")
        .eq("owner_id", user.id)
        .maybeSingle();

      if (error) throw error;
      return data as Restaurant | null;
    },
    enabled: !!user?.id,
  });

  const createRestaurant = useMutation({
    mutationFn: async (data: Partial<Restaurant>) => {
      if (!user?.id) throw new Error("Not authenticated");

      const slug = data.name?.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || "my-restaurant";
      
      const { data: newRestaurant, error } = await supabase
        .from("restaurants")
        .insert({
          owner_id: user.id,
          name: data.name || "My Restaurant",
          slug,
          description: data.description,
          address: data.address,
          phone: data.phone,
          email: data.email,
          website: data.website,
          hours_of_operation: data.hours_of_operation,
          facebook_url: data.facebook_url,
          instagram_url: data.instagram_url,
          twitter_url: data.twitter_url,
          primary_color: data.primary_color || "#C67B45",
          currency: data.currency || "USD",
          currency_symbol: data.currency_symbol || "$",
        })
        .select()
        .single();

      if (error) throw error;
      return newRestaurant as Restaurant;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["restaurant"] });
      toast.success("Restaurant created successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to create restaurant: ${error.message}`);
    },
  });

  const updateRestaurant = useMutation({
    mutationFn: async (data: Partial<Restaurant>) => {
      if (!restaurant?.id) throw new Error("No restaurant found");

      const { data: updated, error } = await supabase
        .from("restaurants")
        .update({
          name: data.name,
          description: data.description,
          address: data.address,
          phone: data.phone,
          email: data.email,
          website: data.website,
          hours_of_operation: data.hours_of_operation,
          facebook_url: data.facebook_url,
          instagram_url: data.instagram_url,
          twitter_url: data.twitter_url,
          primary_color: data.primary_color,
          currency: data.currency,
          currency_symbol: data.currency_symbol,
          banner_url: data.banner_url,
          logo_url: data.logo_url,
        })
        .eq("id", restaurant.id)
        .select()
        .single();

      if (error) throw error;
      return updated as Restaurant;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["restaurant"] });
      toast.success("Restaurant updated successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to update restaurant: ${error.message}`);
    },
  });

  return {
    restaurant,
    isLoading,
    error,
    createRestaurant,
    updateRestaurant,
  };
}
