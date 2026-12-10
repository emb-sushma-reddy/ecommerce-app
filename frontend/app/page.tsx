"use client";

import Link from "next/link";
import Cart, { type Product } from "@/components/Cart";
import { useCart } from "@/components/CartProvider";
import ProductCard from "@/components/Product";

// Sample products (later these can come from the backend: GET http://localhost:5000/products)
const products: Product[] = [
  { id: 1, name: "Wireless Headphones", price: 59.99 },
  { id: 2, name: "Smart Watch", price: 129.99 },
  { id: 3, name: "Laptop Backpack", price: 39.99 },
];

export default function Home() {
  const { items: cartItems, addItem: addToCart, removeItem: removeFromCart } = useCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  function handleAddToCart(product: Product) {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow">
        <h1 className="text-2xl font-bold">My Store</h1>
        <span className="rounded-full bg-blue-600 px-4 py-1 text-sm font-medium text-white">
          Cart: {cartCount}
        </span>
      </header>

      {/* Product grid: 1 column on mobile, 2 on tablets, 3 on desktops */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </section>
      <Cart items={cartItems} onAddItem={addToCart} onRemoveItem={removeFromCart} />
      {cartItems.length > 0 && (
        <div className="mx-auto max-w-6xl px-6 pb-6">
          <Link href="/checkout" className="inline-block rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </main>
  );
}
