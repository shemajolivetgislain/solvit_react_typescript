// src/App.tsx
import LoginForm from "./components/LoginForm";
import ProductCard from "./components/ProductCard";
import type { Product } from "./types/product";

const sampleProduct: Product = {
  id: 1,
  name: "Classic T-Shirt",
  description: "Comfortable and stylish cotton t-shirt.",
  category: {
    id: 10,
    name: "Clothing",
  },
  variants: [
    { id: 1, color: "Red", size: "M", price: 19.99, inStock: true },
    { id: 2, color: "Blue", size: "L", price: 21.99, inStock: false },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-10">
      <ProductCard product={sampleProduct} />
      <div className="mt-10 w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
}

export default App;
