export interface Review {
  id?: string;
  productId: number;
  rating: number;
  comment?: string;
  createdAt: Date;
}