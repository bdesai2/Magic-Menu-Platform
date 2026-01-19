import heroBanner from "@/assets/hero-banner.jpg";

interface Restaurant {
  name: string;
  description: string;
  bannerUrl?: string;
}

interface MenuHeaderProps {
  restaurant: Restaurant;
}

export function MenuHeader({ restaurant }: MenuHeaderProps) {
  return (
    <header className="relative w-full">
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[320px] max-h-[500px] overflow-hidden">
        <img
          src={restaurant.bannerUrl || heroBanner}
          alt={`${restaurant.name} ambiance`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-foreground/20" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-wide text-primary-foreground drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">
            {restaurant.name}
          </h1>
          <p className="max-w-2xl text-base font-light text-primary-foreground/90 drop-shadow-md sm:text-lg md:text-xl">
            {restaurant.description}
          </p>
        </div>
      </div>
    </header>
  );
}
