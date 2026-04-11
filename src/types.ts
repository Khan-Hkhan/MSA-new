export interface Property {
  id: string;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  type: 'House' | 'Condo' | 'Townhouse' | 'Land';
  status: 'Active' | 'Pending' | 'Sold';
  imageUrl: string;
  images: string[];
  description: string;
  features: string[];
  agent: {
    name: string;
    phone: string;
    email: string;
    imageUrl: string;
  };
}
