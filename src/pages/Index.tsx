import { useState, useEffect, useRef, useCallback } from "react";
import { restaurant, categories } from "@/data/menuData";
import { MenuHeader } from "@/components/menu/MenuHeader";
import { CategoryNav } from "@/components/menu/CategoryNav";
import { CategorySection } from "@/components/menu/CategorySection";
import { MenuFooter } from "@/components/menu/MenuFooter";
import { ScrollToTop } from "@/components/menu/ScrollToTop";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || "");
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());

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
  }, []);

  const setSectionRef = useCallback((categoryId: string) => (el: HTMLElement | null) => {
    if (el) {
      sectionRefs.current.set(categoryId, el);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* SEO */}
      <title>{restaurant.name} - Digital Menu</title>
      <meta name="description" content={restaurant.description} />

      {/* Header with Hero Banner */}
      <MenuHeader restaurant={restaurant} />

      {/* Sticky Category Navigation */}
      <CategoryNav
        categories={categories}
        activeCategory={activeCategory}
        onCategoryClick={handleCategoryClick}
      />

      {/* Menu Content */}
      <main className="container mx-auto max-w-5xl px-4 py-8 sm:py-12 md:py-16">
        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {categories.map((category) => (
            <CategorySection
              key={category.id}
              ref={setSectionRef(category.id)}
              category={category}
              currencySymbol={restaurant.currencySymbol}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <MenuFooter restaurant={restaurant} />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
};

export default Index;
