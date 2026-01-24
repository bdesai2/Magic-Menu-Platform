import { Badge } from "@/components/ui/badge";
import { Flame, Leaf, Star } from "lucide-react";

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

interface MenuItemCardProps {
  item: MenuItem;
  currencySymbol: string;
}

export function MenuItemCard({ item, currencySymbol }: MenuItemCardProps) {
  if (!item.isAvailable) return null;

  const isChefSpecial = item.tags?.includes("chef-special");
  const isPopular = item.tags?.includes("popular");
  const isVegetarian = item.dietaryInfo?.includes("vegetarian") || item.dietaryInfo?.includes("vegan");
  const isGlutenFree = item.dietaryInfo?.includes("gluten-free");

  return (
    <article className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        {item.imageUrl && (
          <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-40 md:w-48">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {isChefSpecial && (
              <div className="absolute left-2 top-2">
                <Badge className="bg-accent text-accent-foreground shadow-sm">
                  <Star className="mr-1 h-3 w-3" />
                  Chef's Special
                </Badge>
              </div>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-foreground sm:text-xl">
                {item.title}
              </h3>
              <span className="shrink-0 font-mono text-lg font-bold text-primary">
                {currencySymbol}{item.price}
              </span>
            </div>
            
            <p className="mb-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {item.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2">
            {isPopular && !isChefSpecial && (
              <Badge variant="secondary" className="text-xs">
                Popular
              </Badge>
            )}
            {isVegetarian && (
              <Badge variant="outline" className="border-green-600/30 text-xs text-green-700 dark:text-green-400">
                <Leaf className="mr-1 h-3 w-3" />
                {item.dietaryInfo?.includes("vegan") ? "Vegan" : "Vegetarian"}
              </Badge>
            )}
            {isGlutenFree && (
              <Badge variant="outline" className="text-xs">
                GF
              </Badge>
            )}
            {item.spiceLevel && item.spiceLevel > 0 && (
              <Badge variant="outline" className="border-red-600/30 text-xs text-red-600 dark:text-red-400">
                <Flame className="mr-1 h-3 w-3" />
                {item.spiceLevel > 3 ? "Hot" : "Mild"}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
