import { Product } from '../data/products';
import { X, ShoppingCart } from 'lucide-react';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Image */}
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div>
              <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
                {product.category}
              </span>

              <div className="mt-4 flex items-baseline space-x-3">
                <span className="text-4xl font-bold text-primary-600">
                  ¥{product.price}
                </span>
                <span className="text-xl text-gray-400 line-through">
                  ¥{product.originalPrice}
                </span>
                {discount > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    省{discount}%
                  </span>
                )}
              </div>

              <p className="mt-4 text-gray-700 leading-relaxed text-base">
                <strong>产品简介：</strong>{product.description}
              </p>

              {/* Ingredients */}
              <div className="mt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">主要成分</h3>
                <ul className="space-y-2">
                  {product.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="mt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">功效特点</h3>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dosage */}
              <div className="mt-6 bg-primary-50 p-4 rounded-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-2">服用方法</h3>
                <p className="text-gray-700">{product.dosage}</p>
              </div>

              {/* Stock */}
              <div className="mt-4 text-sm text-gray-600">
                库存：{product.stock} 件
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex gap-4">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 btn-primary flex items-center justify-center"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            加入购物车
          </button>
        </div>
      </div>
    </div>
  );
}
