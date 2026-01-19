import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { usePublicMenu } from "@/hooks/usePublicMenu";
import { MenuHeader } from "@/components/menu/MenuHeader";
import { CategoryNav } from "@/components/menu/CategoryNav";
import { CategorySection } from "@/components/menu/CategorySection";
import { MenuFooter } from "@/components/menu/MenuFooter";
import { ScrollToTop } from "@/components/menu/ScrollToTop";
import { Loader2, UtensilsCrossed, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const { restaurant, categories, isLoading, error } = usePublicMenu();
  const [activeCategory, setActiveCategory] = useState("");
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0]?.id || "");
    }
  }, [categories, activeCategory]);

  const handleCategoryClick = useCallback((categoryId: string) => {
    const element = sectionRefs.current.get(categoryId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveCategory(categoryId);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const categoryId = entry.target.id.replace("category-", "");
            setActiveCategory(categoryId);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sectionRefs.current.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [categories]);

  const setSectionRef = useCallback((categoryId: string) => (el: HTMLElement | null) => {
    if (el) {
      sectionRefs.current.set(categoryId, el);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <UtensilsCrossed className="h-8 w-8 text-primary" />
        </div>
        <h1 className="mb-2 text-2xl font-bold text-foreground">No Menu Available</h1>
        <p className="mb-6 max-w-md text-muted-foreground">
          This menu hasn't been set up yet. If you're the owner, log in to create your restaurant menu.
        </p>
        <Button asChild>
          <Link to="/auth">
            <LogIn className="mr-2 h-4 w-4" />
            Log In to Create Menu
          </Link>
        </Button>
      </div>
    );
  }

  const restaurantForComponents = {
    id: restaurant.id,
    name: restaurant.name,
    slug: restaurant.slug,
    description: restaurant.description || "",
    logoUrl: restaurant.logo_url || undefined,
    bannerUrl: restaurant.banner_url || undefined,
    primaryColor: restaurant.primary_color,
    currency: restaurant.currency,
    currencySymbol: restaurant.currency_symbol,
    address: restaurant.address || undefined,
    phone: restaurant.phone || undefined,
    email: restaurant.email || undefined,
    website: restaurant.website || undefined,
    hoursOfOperation: restaurant.hours_of_operation || undefined,
    socialLinks: {
      facebook: restaurant.facebook_url || undefined,
      instagram: restaurant.instagram_url || undefined,
      twitter: restaurant.twitter_url || undefined,
    },
  };

  const categoriesForComponents = categories.map(cat => ({
    id: cat.id,
    name: cat.name,
    description: cat.description || undefined,
    displayOrder: cat.display_order,
    items: cat.items.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description || "",
      price: Number(item.price),
      imageUrl: item.image_url || undefined,
      isAvailable: item.is_available,
      tags: item.tags || undefined,
      dietaryInfo: item.dietary_info || undefined,
      spiceLevel: item.spice_level || undefined,
    })),
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* SEO */}
      <title>{restaurant.name} - Digital Menu</title>
      <meta name="description" content={restaurant.description || ""} />

      {/* Header with Hero Banner */}
      <MenuHeader restaurant={restaurantForComponents} />

      {/* Sticky Category Navigation */}
      {categoriesForComponents.length > 0 && (
        <CategoryNav
          categories={categoriesForComponents}
          activeCategory={activeCategory}
          onCategoryClick={handleCategoryClick}
        />
      )}

      {/* Menu Content */}
      <main className="container mx-auto max-w-5xl px-4 py-8 sm:py-12 md:py-16">
        {categoriesForComponents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">This menu is being prepared. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-16 md:space-y-20">
            {categoriesForComponents.map((category) => (
              <CategorySection
                key={category.id}
                ref={setSectionRef(category.id)}
                category={category}
                currencySymbol={restaurant.currency_symbol}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <MenuFooter restaurant={restaurantForComponents} />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
};

export default Index;
