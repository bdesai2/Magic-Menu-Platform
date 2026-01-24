import { useState } from "react";
import { useCategories } from "@/hooks/useCategories";
import { useMenuItems } from "@/hooks/useMenuItems";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Loader2, ImageIcon } from "lucide-react";
import { MenuItem } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { MenuItemForm } from "./MenuItemForm";

interface MenuItemsManagerProps {
  restaurantId: string;
  selectedCategoryId: string | null;
  onCategorySelect: (id: string | null) => void;
}

export function MenuItemsManager({ restaurantId, selectedCategoryId, onCategorySelect }: MenuItemsManagerProps) {
  const { categories, isLoading: categoriesLoading } = useCategories(restaurantId);
  const { menuItems, isLoading: itemsLoading, createMenuItem, updateMenuItem, deleteMenuItem } = useMenuItems(selectedCategoryId || undefined);
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState<Partial<MenuItem>>({
    title: "",
    description: "",
    price: 0,
    image_url: "",
    is_available: true,
    tags: [],
    dietary_info: [],
    spice_level: 0,
  });

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      price: 0,
      image_url: "",
      is_available: true,
      tags: [],
      dietary_info: [],
      spice_level: 0,
    });
  };

  const handleCreate = () => {
    createMenuItem.mutate(formData, {
      onSuccess: () => {
        setIsCreateOpen(false);
        resetForm();
      },
    });
  };

  const handleUpdate = () => {
    if (!editingItem) return;
    updateMenuItem.mutate(
      { id: editingItem.id, ...formData },
      {
        onSuccess: () => {
          setEditingItem(null);
          resetForm();
        },
      }
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this menu item?")) {
      deleteMenuItem.mutate(id);
    }
  };

  const openEdit = (item: MenuItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description || "",
      price: item.price,
      image_url: item.image_url || "",
      is_available: item.is_available,
      tags: item.tags || [],
      dietary_info: item.dietary_info || [],
      spice_level: item.spice_level || 0,
    });
  };

  if (categoriesLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Menu Items</h2>
          <p className="text-muted-foreground">Add and manage your menu items</p>
        </div>
      </div>

      {categories.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground mb-4">Create categories first before adding menu items.</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex items-center gap-4">
            <Select value={selectedCategoryId || ""} onValueChange={(val) => onCategorySelect(val || null)}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedCategoryId && (
              <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Item
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create Menu Item</DialogTitle>
                  </DialogHeader>
                  <MenuItemForm
                    formData={formData}
                    onFormChange={setFormData}
                    onSubmit={handleCreate}
                    isSubmitting={createMenuItem.isPending}
                    isEdit={false}
                  />
                </DialogContent>
              </Dialog>
            )}
          </div>

          {selectedCategoryId && (
            itemsLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : menuItems.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-muted-foreground mb-4">No items in this category yet.</p>
                  <Button onClick={() => setIsCreateOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add First Item
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {menuItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="flex gap-4 py-4">
                      <div className="h-20 w-20 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                        {item.image_url ? (
                          <img 
                            src={item.image_url} 
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <ImageIcon className="h-8 w-8 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-medium text-foreground">{item.title}</h3>
                            <p className="text-sm font-semibold text-primary">${item.price.toFixed(2)}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Switch
                              checked={item.is_available}
                              onCheckedChange={(checked) => 
                                updateMenuItem.mutate({ id: item.id, is_available: checked })
                              }
                            />
                            <Button variant="ghost" size="icon" onClick={() => openEdit(item)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => handleDelete(item.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        {item.description && (
                          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                            {item.description}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-1 mt-2">
                          {item.tags?.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                          ))}
                          {item.dietary_info?.map(info => (
                            <Badge key={info} variant="outline" className="text-xs">{info}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )
          )}
        </>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!editingItem} onOpenChange={() => setEditingItem(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Menu Item</DialogTitle>
          </DialogHeader>
          <MenuItemForm
            formData={formData}
            onFormChange={setFormData}
            onSubmit={handleUpdate}
            isSubmitting={updateMenuItem.isPending}
            isEdit={true}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
