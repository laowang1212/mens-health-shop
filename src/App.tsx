import { useState } from 'react';
import { Product } from './data/products';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import SalesAssistant from './components/SalesAssistant';

interface CartItem {
  product: Product;
  quantity: number;
}

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.product.stock, item.quantity + 1) }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: number) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const total = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const message = `
感谢您的订单！

订单内容：
${cartItems.map((item) => `- ${item.product.name} x${item.quantity}`).join('\n')}

总计：¥${total.toFixed(2)}

我们会尽快为您处理订单。
    `.trim();

    alert(message);
    setCartItems([]);
    setIsCartOpen(false);
  };

  const handleContactSubmit = async (formData: { name: string; phone: string; message: string }) => {
    // 保存消息到本地存储
    const { saveMessage } = await import('./data/messages');
    saveMessage(formData);
    return true;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <main className="flex-1">
        <Hero />
        <Products
          onAddToCart={addToCart}
          onViewDetails={setSelectedProduct}
        />
        <About />
        <Contact />
      </main>
      <Footer />

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      {/* Cart */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      {/* Sales AI Assistant */}
      <SalesAssistant
        onAddToCart={addToCart}
        onViewProduct={setSelectedProduct}
      />
    </div>
  );
}

export default App;
