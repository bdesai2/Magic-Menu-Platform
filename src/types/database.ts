// Database types for the menu system
export interface Restaurant {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  banner_url: string | null;
  primary_color: string;
  currency: string;
  currency_symbol: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  hours_of_operation: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  twitter_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  restaurant_id: string;
  name: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  category_id: string;
  title: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  tags: string[];
  dietary_info: string[];
  spice_level: number;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface CategoryWithItems extends Category {
  items: MenuItem[];
}

export interface RestaurantWithCategories extends Restaurant {
  categories: CategoryWithItems[];
}
