import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { MenuItem } from "@/types/database";

const DIETARY_OPTIONS = ["vegetarian", "vegan", "gluten-free", "dairy-free", "nut-free"];
const TAG_OPTIONS = ["chef-special", "popular", "new", "seasonal", "spicy"];

interface MenuItemFormProps {
  formData: Partial<MenuItem>;
  onFormChange: (data: Partial<MenuItem>) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  isEdit?: boolean;
}

function toggleArrayItem(array: string[], item: string): string[] {
  return array.includes(item)
    ? array.filter(i => i !== item)
    : [...array, item];
}

export function MenuItemForm({
  formData,
  onFormChange,
  onSubmit,
  isSubmitting,
  isEdit = false,
}: MenuItemFormProps) {
  return (
    <div className="space-y-4 pt-4">
      <div className="space-y-2">
        <Label htmlFor="item-title">Title</Label>
        <Input
          id="item-title"
          value={formData.title || ""}
          onChange={(e) => onFormChange({ ...formData, title: e.target.value })}
          placeholder="Grilled Salmon"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="item-description">Description</Label>
        <Textarea
          id="item-description"
          value={formData.description || ""}
          onChange={(e) => onFormChange({ ...formData, description: e.target.value })}
          placeholder="Fresh Atlantic salmon with lemon butter sauce..."
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="item-price">Price</Label>
          <Input
            id="item-price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price ?? 0}
            onChange={(e) => onFormChange({ ...formData, price: parseFloat(e.target.value) || 0 })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="item-spice">Spice Level (0-5)</Label>
          <Input
            id="item-spice"
            type="number"
            min="0"
            max="5"
            value={formData.spice_level ?? 0}
            onChange={(e) => onFormChange({ ...formData, spice_level: parseInt(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="item-image">Image URL</Label>
        <Input
          id="item-image"
          value={formData.image_url || ""}
          onChange={(e) => onFormChange({ ...formData, image_url: e.target.value })}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="space-y-2">
        <Label>Tags</Label>
        <div className="flex flex-wrap gap-2">
          {TAG_OPTIONS.map(tag => (
            <Badge
              key={tag}
              variant={formData.tags?.includes(tag) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => onFormChange({
                ...formData,
                tags: toggleArrayItem(formData.tags || [], tag)
              })}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Dietary Info</Label>
        <div className="flex flex-wrap gap-2">
          {DIETARY_OPTIONS.map(info => (
            <Badge
              key={info}
              variant={formData.dietary_info?.includes(info) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => onFormChange({
                ...formData,
                dietary_info: toggleArrayItem(formData.dietary_info || [], info)
              })}
            >
              {info}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="item-available">Available</Label>
        <Switch
          id="item-available"
          checked={formData.is_available ?? true}
          onCheckedChange={(checked) => onFormChange({ ...formData, is_available: checked })}
        />
      </div>

      <Button
        onClick={onSubmit}
        className="w-full"
        disabled={isSubmitting || !formData.title}
      >
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isEdit ? "Save Changes" : "Create Item"}
      </Button>
    </div>
  );
}
