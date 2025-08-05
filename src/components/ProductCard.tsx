// src/components/ProductCard.tsx

import React from "react";
import type { Product } from "../types/product";

type Props = {
  product: Product;
};

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="max-w-sm rounded-2xl shadow-md border p-5 bg-white hover:shadow-lg transition duration-300">
      <h2 className="text-xl font-bold mb-1">{product.name}</h2>
      <p className="text-sm text-gray-500 mb-2">{product.category.name}</p>
      <p className="text-gray-700 text-sm mb-4">{product.description}</p>

      <div className="space-y-2">
        {product.variants.map((variant) => (
          <div
            key={variant.id}
            className="flex items-center justify-between text-sm bg-gray-50 rounded-md p-2"
          >
            <span>
              {variant.color} / {variant.size}
            </span>
            <span className="font-semibold">${variant.price.toFixed(2)}</span>
            <span
              className={`text-xs ${
                variant.inStock ? "text-green-600" : "text-red-500"
              }`}
            >
              {variant.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
