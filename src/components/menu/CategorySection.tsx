import { forwardRef } from "react";
import { MenuItemCard } from "./MenuItemCard";

interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  tags?: string[];
  dietaryInfo?: string[];
  spiceLevel?: number;
}

interface Category {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
}

interface CategorySectionProps {
  category: Category;
  currencySymbol: string;
}

export const CategorySection = forwardRef<HTMLElement, CategorySectionProps>(
  ({ category, currencySymbol }, ref) => {
    const availableItems = category.items.filter((item) => item.isAvailable);

    if (availableItems.length === 0) return null;

    return (
      <section ref={ref} id={`category-${category.id}`} className="scroll-mt-20">
        <div className="mb-6 text-center sm:mb-8">
          <h2 className="mb-2 font-serif text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            {category.name}
          </h2>
          {category.description && (
            <p className="mx-auto max-w-xl text-sm text-muted-foreground sm:text-base">
              {category.description}
            </p>
          )}
          <div className="mx-auto mt-4 h-px w-16 bg-primary/40" />
        </div>

        <div className="grid gap-4 sm:gap-6">
          {availableItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              currencySymbol={currencySymbol}
            />
          ))}
        </div>
      </section>
    );
  }
);

CategorySection.displayName = "CategorySection";
