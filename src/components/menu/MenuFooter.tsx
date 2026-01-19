import { MapPin, Phone, Mail, Globe, Clock, Instagram, Facebook, Twitter } from "lucide-react";

interface Restaurant {
  name: string;
  description: string;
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

interface MenuFooterProps {
  restaurant: Restaurant;
}

export function MenuFooter({ restaurant }: MenuFooterProps) {
  const contactItems = [
    { icon: MapPin, value: restaurant.address, href: restaurant.address ? `https://maps.google.com/?q=${encodeURIComponent(restaurant.address)}` : undefined },
    { icon: Phone, value: restaurant.phone, href: restaurant.phone ? `tel:${restaurant.phone}` : undefined },
    { icon: Mail, value: restaurant.email, href: restaurant.email ? `mailto:${restaurant.email}` : undefined },
    { icon: Globe, value: restaurant.website, href: restaurant.website ? `https://${restaurant.website}` : undefined },
  ].filter((item) => item.value);

  const socialIcons = {
    instagram: Instagram,
    facebook: Facebook,
    twitter: Twitter,
  };

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto max-w-5xl px-4 py-12 sm:py-16">
        <div className="mb-8 text-center">
          <h2 className="mb-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
            {restaurant.name}
          </h2>
          <p className="text-muted-foreground">{restaurant.description}</p>
        </div>

        {/* Hours */}
        {restaurant.hoursOfOperation && (
          <div className="mb-8 flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-2 text-primary">
              <Clock className="h-5 w-5" />
              <span className="font-medium">Hours</span>
            </div>
            <p className="text-sm text-muted-foreground sm:text-base">
              {restaurant.hoursOfOperation}
            </p>
          </div>
        )}

        {/* Contact Info */}
        {contactItems.length > 0 && (
          <div className="mb-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
            {contactItems.map(({ icon: Icon, value, href }, index) => (
              <a
                key={index}
                href={href}
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Icon className="h-4 w-4" />
                <span>{value}</span>
              </a>
            ))}
          </div>
        )}

        {/* Social Links */}
        {restaurant.socialLinks && Object.values(restaurant.socialLinks).some(Boolean) && (
          <div className="mb-8 flex justify-center gap-4">
            {Object.entries(restaurant.socialLinks).map(([platform, url]) => {
              const Icon = socialIcons[platform as keyof typeof socialIcons];
              if (!Icon || !url) return null;
              return (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-secondary p-3 text-secondary-foreground transition-all hover:bg-primary hover:text-primary-foreground"
                  aria-label={`Follow us on ${platform}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        )}

        {/* Copyright */}
        <div className="text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {restaurant.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
