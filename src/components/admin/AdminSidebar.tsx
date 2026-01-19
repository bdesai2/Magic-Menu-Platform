import { UtensilsCrossed, FolderOpen, Settings, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface AdminSidebarProps {
  currentView: string;
  onViewChange: (view: "menu" | "categories" | "settings") => void;
  restaurantName: string;
}

export function AdminSidebar({ currentView, onViewChange, restaurantName }: AdminSidebarProps) {
  const navItems = [
    { id: "menu", label: "Menu Items", icon: UtensilsCrossed },
    { id: "categories", label: "Categories", icon: FolderOpen },
    { id: "settings", label: "Settings", icon: Settings },
  ] as const;

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-lg font-semibold text-foreground truncate">
          {restaurantName}
        </h1>
        <p className="text-sm text-muted-foreground">Admin Dashboard</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            variant={currentView === id ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start gap-3",
              currentView === id && "bg-secondary"
            )}
            onClick={() => onViewChange(id)}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Button>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <Button variant="outline" className="w-full gap-2" asChild>
          <Link to="/" target="_blank">
            <ExternalLink className="h-4 w-4" />
            View Menu
          </Link>
        </Button>
      </div>
    </aside>
  );
}
