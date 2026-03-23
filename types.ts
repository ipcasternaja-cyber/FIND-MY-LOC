
export type ResourceType = 'location' | 'studio';
export type TransactionType = 'rent' | 'buy' | 'both';
export type ViewMode = 'explore' | 'reels';

export interface Owner {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  verified: boolean;
  description: string;
  locationsCount: number;
}

export interface Resource {
  id: string;
  type: ResourceType;
  transactionType: TransactionType;
  price?: string;
  name: string;
  description: string;
  address: string;
  tags: string[];
  imageUrl: string;
  rating?: number;
  uri?: string;
  distance?: string;
  owner?: Owner;
  coordinates?: { lat: number; lng: number };
  features?: string[];
  rooms?: string[];
  capacity?: string;
  amenities?: string[];
  gallery?: string[];
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}

export interface SearchResult {
  text: string;
  groundingChunks: any[];
}

export interface UserLocation {
  latitude: number;
  longitude: number;
}
