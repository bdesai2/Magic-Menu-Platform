import { useState } from "react";
import { Restaurant } from "@/types/database";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import { RestaurantSettings } from "./RestaurantSettings";
import { CategoriesManager } from "./CategoriesManager";
import { MenuItemsManager } from "./MenuItemsManager";

interface AdminLayoutProps {
  restaurant: Restaurant;
}

type AdminView = "menu" | "categories" | "settings";

export function AdminLayout({ restaurant }: AdminLayoutProps) {
  const [currentView, setCurrentView] = useState<AdminView>("menu");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        restaurantName={restaurant.name}
      />
      <div className="flex-1 flex flex-col">
        <AdminHeader restaurant={restaurant} />
        <main className="flex-1 p-6">
          {currentView === "settings" && (
            <RestaurantSettings restaurant={restaurant} />
          )}
          {currentView === "categories" && (
            <CategoriesManager 
              restaurantId={restaurant.id}
            />
          )}
          {currentView === "menu" && (
            <MenuItemsManager 
              restaurantId={restaurant.id}
              selectedCategoryId={selectedCategoryId}
              onCategorySelect={setSelectedCategoryId}
            />
          )}
        </main>
      </div>
    </div>
  );
}
