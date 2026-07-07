// src/types.ts

export interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  description: string;
  instagram?: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: 'all' | 'cut' | 'color' | 'style' | 'groom';
  title: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
}
