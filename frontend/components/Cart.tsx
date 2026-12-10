"use client";

export type Product = {
  id: number;
  name: string;
  price: number;
};

export type CartItem = Product & {
  quantity: number;
};

type CartProps = {
  items: CartItem[];
  onAddItem: (product: Product) => void;
  onRemoveItem: (id: number) => void;
};

export default function Cart({ items, onAddItem, onRemoveItem }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section aria-labelledby="cart-heading" className="mx-auto mb-6 max-w-6xl px-6">
      <div className="rounded-lg bg-white p-4 shadow">
        <h2 id="cart-heading" className="text-xl font-bold">Shopping Cart</h2>

        {items.length === 0 ? (
          <p className="mt-4 text-gray-600">Your cart is empty.</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-600">
                    ${item.price.toFixed(2)} each &middot; Quantity: {item.quantity}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onAddItem(item)}
                    aria-label={`Add one ${item.name}`}
                    className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Add one
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-100"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 text-lg font-bold">Total: ${total.toFixed(2)}</p>
      </div>
    </section>
  );
}