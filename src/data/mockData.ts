import { Property } from '../types';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Architectural Masterpiece',
    price: 4500000,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 6500,
    address: '1234 Skyline Drive',
    city: 'Beverly Hills',
    state: 'CA',
    zip: '90210',
    type: 'House',
    status: 'Active',
    imageUrl: 'https://picsum.photos/seed/mansion1/1200/800',
    images: [
      'https://picsum.photos/seed/mansion1/1200/800',
      'https://picsum.photos/seed/mansion1_interior/1200/800',
    ],
    description: 'A stunning modern masterpiece with panoramic city views, infinity pool, and state-of-the-art smart home technology.',
    features: ['Infinity Pool', 'Home Theater', 'Wine Cellar', 'Smart Home'],
    agent: {
      name: 'Sarah Jenkins',
      phone: '(555) 123-4567',
      email: 'sarah@zoho.com',
      imageUrl: 'https://picsum.photos/seed/agent1/200/200'
    }
  },
  {
    id: '2',
    title: 'Historic Downtown Loft',
    price: 1250000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 2100,
    address: '500 Arts District Blvd #4B',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90013',
    type: 'Condo',
    status: 'Active',
    imageUrl: 'https://picsum.photos/seed/loft1/1200/800',
    images: [
      'https://picsum.photos/seed/loft1/1200/800',
    ],
    description: 'Exposed brick, 15-foot ceilings, and original hardwood floors in the heart of the Arts District.',
    features: ['Exposed Brick', 'High Ceilings', 'Rooftop Access', 'Doorman'],
    agent: {
      name: 'Michael Chen',
      phone: '(555) 987-6543',
      email: 'michael@zoho.com',
      imageUrl: 'https://picsum.photos/seed/agent2/200/200'
    }
  },
  {
    id: '3',
    title: 'Coastal Retreat',
    price: 3200000,
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3800,
    address: '88 Ocean View Lane',
    city: 'Malibu',
    state: 'CA',
    zip: '90265',
    type: 'House',
    status: 'Active',
    imageUrl: 'https://picsum.photos/seed/coastal1/1200/800',
    images: [
      'https://picsum.photos/seed/coastal1/1200/800',
    ],
    description: 'Direct beach access and sweeping ocean views from every room in this beautifully updated coastal home.',
    features: ['Beach Access', 'Ocean View', 'Guest House', 'Outdoor Kitchen'],
    agent: {
      name: 'Sarah Jenkins',
      phone: '(555) 123-4567',
      email: 'sarah@zoho.com',
      imageUrl: 'https://picsum.photos/seed/agent1/200/200'
    }
  },
  {
    id: '4',
    title: 'Serene Mountain Estate',
    price: 2850000,
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4200,
    address: '77 Pine Ridge Rd',
    city: 'Aspen',
    state: 'CO',
    zip: '81611',
    type: 'House',
    status: 'Active',
    imageUrl: 'https://picsum.photos/seed/mountain1/1200/800',
    images: [
      'https://picsum.photos/seed/mountain1/1200/800',
    ],
    description: 'Private mountain retreat surrounded by national forest with ski-in/ski-out access.',
    features: ['Ski-in/Ski-out', 'Hot Tub', 'Fireplace', 'Wraparound Deck'],
    agent: {
      name: 'David Rossi',
      phone: '(555) 456-7890',
      email: 'david@zoho.com',
      imageUrl: 'https://picsum.photos/seed/agent3/200/200'
    }
  }
];
