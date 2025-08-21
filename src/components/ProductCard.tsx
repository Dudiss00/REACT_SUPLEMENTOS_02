// components/ProductCard.tsx
'use client';

import useCartStore from '../app/store/cart-store';

export default function ProductCard({ product }: { product: any }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col items-center text-center">
      <img
        src={`/images/${product.image}`}
        alt={product.name}
        className="w-36 h-36 object-cover mb-4 rounded-md"
      />
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
      <p className="text-purple-700 font-bold text-lg mb-4">R$ {product.price.toFixed(2)}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-md font-medium transition"
      >
        Adicionar ao Carrinho
      </button>
    </div>
  );
}

