export interface GiftSet {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
}

export interface OrderPayload {
  name: string;
  phone: string;
  setId?: string;
  consent: boolean;
}
