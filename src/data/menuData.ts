import bruschettaImg from "@/assets/food/bruschetta.jpg";
import calamariImg from "@/assets/food/calamari.jpg";
import ribeyeImg from "@/assets/food/ribeye.jpg";
import salmonImg from "@/assets/food/salmon.jpg";
import risottoImg from "@/assets/food/risotto.jpg";
import tiramisuImg from "@/assets/food/tiramisu.jpg";
import cocktailImg from "@/assets/food/cocktail.jpg";

export interface MenuItem {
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

export interface Category {
  id: string;
  name: string;
  description?: string;
  displayOrder: number;
  items: MenuItem[];
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoUrl?: string;
  bannerUrl?: string;
  primaryColor: string;
  currency: string;
  currencySymbol: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  hoursOfOperation?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
}

export const restaurant: Restaurant = {
  id: "1",
  name: "La Bella Cucina",
  slug: "la-bella-cucina",
  description: "Contemporary Italian cuisine crafted with passion and the finest seasonal ingredients",
  primaryColor: "#C67B45",
  currency: "USD",
  currencySymbol: "$",
  address: "123 Gourmet Avenue, Culinary District, NY 10001",
  phone: "+1 (555) 123-4567",
  email: "reservations@labellacucina.com",
  website: "www.labellacucina.com",
  hoursOfOperation: "Mon-Thu: 5pm-10pm • Fri-Sat: 5pm-11pm • Sun: 4pm-9pm",
  socialLinks: {
    instagram: "https://instagram.com/labellacucina",
    facebook: "https://facebook.com/labellacucina",
  },
};

export const categories: Category[] = [
  {
    id: "1",
    name: "Appetizers",
    description: "Start your culinary journey with our carefully crafted starters",
    displayOrder: 1,
    items: [
      {
        id: "item-1",
        title: "Bruschetta Classica",
        description: "Grilled artisan bread topped with vine-ripened tomatoes, fresh basil, garlic, and aged balsamic reduction",
        price: 14,
        imageUrl: bruschettaImg,
        isAvailable: true,
        tags: ["chef-special"],
        dietaryInfo: ["vegetarian"],
      },
      {
        id: "item-2",
        title: "Calamari Fritti",
        description: "Crispy golden-fried calamari served with house-made marinara and lemon aioli",
        price: 18,
        imageUrl: calamariImg,
        isAvailable: true,
        tags: ["popular"],
      },
      {
        id: "item-3",
        title: "Burrata Caprese",
        description: "Creamy burrata cheese with heirloom tomatoes, fresh basil, and extra virgin olive oil",
        price: 16,
        isAvailable: true,
        dietaryInfo: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    id: "2",
    name: "Main Courses",
    description: "Exquisite entrées prepared with passion and the finest ingredients",
    displayOrder: 2,
    items: [
      {
        id: "item-4",
        title: "Prime Ribeye Steak",
        description: "16oz dry-aged ribeye with herb butter, roasted vegetables, and truffle mashed potatoes",
        price: 52,
        imageUrl: ribeyeImg,
        isAvailable: true,
        tags: ["chef-special", "popular"],
      },
      {
        id: "item-5",
        title: "Pan-Seared Salmon",
        description: "Wild-caught Atlantic salmon with lemon dill sauce, grilled asparagus, and quinoa pilaf",
        price: 38,
        imageUrl: salmonImg,
        isAvailable: true,
        dietaryInfo: ["gluten-free"],
      },
      {
        id: "item-6",
        title: "Truffle Mushroom Risotto",
        description: "Creamy Arborio rice with wild mushrooms, black truffle oil, and aged Parmigiano-Reggiano",
        price: 32,
        imageUrl: risottoImg,
        isAvailable: true,
        tags: ["popular"],
        dietaryInfo: ["vegetarian", "gluten-free"],
      },
      {
        id: "item-7",
        title: "Osso Buco",
        description: "Braised veal shank with saffron risotto, gremolata, and natural jus",
        price: 45,
        isAvailable: false,
        tags: ["seasonal"],
      },
    ],
  },
  {
    id: "3",
    name: "Desserts",
    description: "Sweet endings to complete your dining experience",
    displayOrder: 3,
    items: [
      {
        id: "item-8",
        title: "Classic Tiramisu",
        description: "Layers of espresso-soaked ladyfingers, mascarpone cream, and dusted cocoa",
        price: 14,
        imageUrl: tiramisuImg,
        isAvailable: true,
        tags: ["chef-special", "popular"],
      },
      {
        id: "item-9",
        title: "Panna Cotta",
        description: "Vanilla bean panna cotta with seasonal berry compote and mint",
        price: 12,
        isAvailable: true,
        dietaryInfo: ["gluten-free"],
      },
      {
        id: "item-10",
        title: "Chocolate Fondant",
        description: "Warm chocolate lava cake with vanilla gelato and raspberry coulis",
        price: 15,
        isAvailable: true,
      },
    ],
  },
  {
    id: "4",
    name: "Cocktails & Beverages",
    description: "Handcrafted cocktails and curated beverages",
    displayOrder: 4,
    items: [
      {
        id: "item-11",
        title: "Old Fashioned",
        description: "Bourbon, Angostura bitters, orange peel, and Luxardo cherry",
        price: 16,
        imageUrl: cocktailImg,
        isAvailable: true,
        tags: ["popular"],
      },
      {
        id: "item-12",
        title: "Aperol Spritz",
        description: "Aperol, Prosecco, and a splash of soda with fresh orange slice",
        price: 14,
        isAvailable: true,
      },
      {
        id: "item-13",
        title: "Italian Lemonade",
        description: "Fresh-squeezed lemons, sparkling water, and a hint of basil",
        price: 8,
        isAvailable: true,
        dietaryInfo: ["vegan"],
      },
    ],
  },
];
