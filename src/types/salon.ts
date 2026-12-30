export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  description: string;
  durationMinutes: number;
  priceLabel: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imagePath: string;
  alt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  whatsappPhone: string;
  locationLabel: string;
  hoursLabel: string;
}
