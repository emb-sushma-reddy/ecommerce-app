import type { Product as ProductData } from "./Cart";

type ProductProps = {
  product: ProductData;
  onAddToCart: (product: ProductData) => void;
};

export default function Product({ product, onAddToCart }: ProductProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow transition hover:shadow-lg">
      <div className="flex h-48 items-center justify-center bg-gray-200 text-gray-500">
        Image
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="mt-1 text-xl font-bold text-blue-600">
          ${product.price.toFixed(2)}
        </p>
        <button
          onClick={() => onAddToCart(product)}
          className="mt-4 rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
