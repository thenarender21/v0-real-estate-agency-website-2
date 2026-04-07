export interface Property {
  id: string;
  title: string;
  location: string;
  bhk: number;
  propertyType: 'Apartment' | 'Villa' | 'Plot' | 'Penthouse';
  listingType: 'Sale' | 'Rent';
  price: number;
  area: number;
  image: string;
  badge: 'FOR SALE' | 'FOR RENT' | 'FEATURED';
  beds: number;
  baths: number;
  amenities: string[];
}

const images = [
  'C:\\Users\\narender21\\.gemini\\antigravity\\brain\\5e9509dc-2401-4b72-a4c5-941620ef83f2\\thane_apartment_1_1775110115235.png',
  'C:\\Users\\narender21\\.gemini\\antigravity\\brain\\5e9509dc-2401-4b72-a4c5-941620ef83f2\\thane_apartment_2_1775110131321.png',
  'C:\\Users\\narender21\\.gemini\\antigravity\\brain\\5e9509dc-2401-4b72-a4c5-941620ef83f2\\thane_apartment_3_1775110155018.png',
  'C:\\Users\\narender21\\.gemini\\antigravity\\brain\\5e9509dc-2401-4b72-a4c5-941620ef83f2\\thane_apartment_4_1775110173917.png',
];

export const properties: Property[] = [
  {
    id: '1',
    title: 'Luxury 3 BHK in Hiranandani Estate',
    location: 'Hiranandani Estate, Thane',
    bhk: 3,
    propertyType: 'Apartment',
    listingType: 'Sale',
    price: 24500000,
    area: 1650,
    image: images[1],
    badge: 'FEATURED',
    beds: 3,
    baths: 3,
    amenities: ['Clubhouse', 'Gym', 'Swimming Pool', 'Security', 'Neo-classical Architecture'],
  },
  {
    id: '2',
    title: 'Cozy 1 BHK at Rosa Bella',
    location: 'Rosa Bella, Thane West',
    bhk: 1,
    propertyType: 'Apartment',
    listingType: 'Rent',
    price: 28000,
    area: 650,
    image: images[0],
    badge: 'FOR RENT',
    beds: 1,
    baths: 1,
    amenities: ['Basement Parking', 'Power Backup', 'Security'],
  },
  {
    id: '3',
    title: 'Premium 2 BHK in Puraniks City',
    location: 'Puraniks City, Thane West',
    bhk: 2,
    propertyType: 'Apartment',
    listingType: 'Sale',
    price: 9800000,
    area: 1050,
    image: images[2],
    badge: 'FOR SALE',
    beds: 2,
    baths: 2,
    amenities: ['Garden', 'Jogging Track', 'Security', 'Intercom'],
  },
  {
    id: '4',
    title: 'Modern 3 BHK in Acme Ozone',
    location: 'Acme Ozone, Manpada',
    bhk: 3,
    propertyType: 'Apartment',
    listingType: 'Sale',
    price: 18500000,
    area: 1400,
    image: images[3],
    badge: 'FEATURED',
    beds: 3,
    baths: 3,
    amenities: ['Gym', 'Playground', 'Badminton Court', 'Security'],
  },
  {
    id: '5',
    title: 'Spacious 2 BHK at Ritu Gardenia',
    location: 'Ritu Gardenia, Kasarvadavali',
    bhk: 2,
    propertyType: 'Apartment',
    listingType: 'Rent',
    price: 35000,
    area: 1100,
    image: images[0],
    badge: 'FOR RENT',
    beds: 2,
    baths: 2,
    amenities: ['Ample Parking', 'CCTV', 'Garden'],
  },
  {
    id: '6',
    title: 'Luxury 4 BHK Sky Villa',
    location: 'One Hiranandani Park, Thane East',
    bhk: 4,
    propertyType: 'Penthouse',
    listingType: 'Sale',
    price: 65000000,
    area: 3200,
    image: images[1],
    badge: 'FEATURED',
    beds: 4,
    baths: 4,
    amenities: ['Private Elevator', 'Home Automation', 'Sky Lounge', 'Concierge'],
  },
  {
    id: '7',
    title: 'Comfortable 2 BHK in Vijay Garden',
    location: 'Vijay Garden, Thane West',
    bhk: 2,
    propertyType: 'Apartment',
    listingType: 'Sale',
    price: 11500000,
    area: 1000,
    image: images[2],
    badge: 'FOR SALE',
    beds: 2,
    baths: 2,
    amenities: ['Lift', 'Open Parking', 'Maintenance Staff'],
  },
  {
    id: '8',
    title: 'Modern 1 BHK in Haware City',
    location: 'Haware City, Kasarvadavali',
    bhk: 1,
    propertyType: 'Apartment',
    listingType: 'Rent',
    price: 22000,
    area: 580,
    image: images[3],
    badge: 'FOR RENT',
    beds: 1,
    baths: 1,
    amenities: ['Clubhouse', 'Supermarket nearby', 'Security'],
  },
  {
    id: '9',
    title: 'Premium 3 BHK in Cosmos Jewel',
    location: 'Cosmos Jewel, Azad Nagar',
    bhk: 3,
    propertyType: 'Apartment',
    listingType: 'Sale',
    price: 21000000,
    area: 1550,
    image: images[0],
    badge: 'FOR SALE',
    beds: 3,
    baths: 3,
    amenities: ['Terrace Garden', 'Modular Kitchen', 'CCTV'],
  },
  {
    id: '10',
    title: 'Luxury 2 BHK at Everest World',
    location: 'Everest World, Kolshet Road',
    bhk: 2,
    propertyType: 'Apartment',
    listingType: 'Sale',
    price: 13500000,
    area: 1100,
    image: images[1],
    badge: 'FEATURED',
    beds: 2,
    baths: 2,
    amenities: ['Temple', 'Jogging Track', 'Senior Citizen Corner'],
  },
]

// Expand with more properties
const locations = ['Thane West', 'Hiranandani Estate', 'Kasarvadavali', 'Majiwada', 'Manpada', 'Kolshet Road'];
const bhks = [1, 2, 3];
const listingTypes = ['Sale', 'Rent'] as const;

for (let i = 0; i < 45; i++) {
  const bhk = bhks[i % 3];
  const listingType = listingTypes[i % 2];
  const location = locations[i % 6];
  const basePrice = listingType === 'Sale' ? (bhk === 1 ? 6500000 : bhk === 2 ? 11500000 : 18500000) : (bhk === 1 ? 22000 : bhk === 2 ? 32000 : 45000);
  const price = basePrice + (i * 25000);
  
  properties.push({
    id: (i + 11).toString(),
    title: `${bhk} BHK ${listingType === 'Sale' ? 'Premium Apartment' : 'Cozy Rental Home'} - Ph ${Math.floor(i / 5) + 1}`,
    location: `${location}, Thane`,
    bhk: bhk,
    propertyType: 'Apartment',
    listingType: listingType,
    price: price,
    area: (bhk * 550) + (i * 10),
    image: images[i % 4],
    badge: listingType === 'Sale' ? 'FOR SALE' : 'FOR RENT',
    beds: bhk,
    baths: bhk === 1 ? 1 : 2,
    amenities: ['Parking', 'Security', 'Water Supply', 'Lift'],
  });
}

export const testimonials = [
  {
    name: 'Happy Client',
    role: 'Property Buyer',
    text: 'Best service in whole Thane... found a very good flat. The staff was very welcoming and supportive.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    name: 'Satisfied Customer',
    role: 'Property Renter',
    text: 'Mukund and Devesh were the point of contact — from flat searching to agreement and moving in, Mukund was always there to make the process easy.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    name: 'Trusted Client',
    role: 'Home Buyer',
    text: 'Working with Mukund ji was an ultimate pleasure. Complete transparency in every transaction. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
];
