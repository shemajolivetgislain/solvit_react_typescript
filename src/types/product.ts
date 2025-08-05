// src/types/product.ts

export type Category = {
  id: number;
  name: string;
};

export type Variant = {
  id: number;
  color: string;
  size: string;
  price: number;
  inStock: boolean;
};

export type Product = {
  id: number;
  name: string;
  description: string;
  category: Category;
  variants: Variant[];
  createdAt: string;
  updatedAt: string;
};


// Extend Product
// interface DigitalProduct extends Product {
//   fileSizeMB: number;
//   format: string;
// }