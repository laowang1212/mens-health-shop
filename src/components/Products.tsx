import { useState } from 'react';
import { Product, categories } from '../data/products';
import ProductCard from './ProductCard';
import { Filter } from 'lucide-react';

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function Products({ onAddToCart, onViewDetails }: ProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState('全部产品');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = selectedCategory === '全部产品'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            精选产品
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            专为中年男性健康需求打造，每一种产品都经过严格质量检测
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center space-x-2 text-gray-700 font-semibold mb-4"
          >
            <Filter className="h-5 w-5" />
            <span>筛选类别</span>
          </button>

          <div className={`${showFilters ? 'block' : 'hidden'} md:block`}>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">该分类下暂无产品</p>
          </div>
        )}
      </div>
    </section>
  );
}

// Import products at the top
import { products } from '../data/products';
