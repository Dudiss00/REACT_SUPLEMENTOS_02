// app/produtos/page.tsx
import products from '../../data/products';
import ProductCard from '../../components/ProductCard';

export default function ProdutosPage() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-center text-black mb-12">
        Nossos Suplementos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}


