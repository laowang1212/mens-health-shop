import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, User, Bot, X, ShoppingCart, Package } from 'lucide-react';
import { createSalesAI, SalesAI, Message } from '../data/salesKnowledge';
import { Product } from '../data/products';

interface SalesAssistantProps {
  onAddToCart?: (product: Product) => void;
  onViewProduct?: (product: Product) => void;
}

const SalesAssistant: React.FC<SalesAssistantProps> = ({ onAddToCart, onViewProduct }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [salesAI, setSalesAI] = useState<SalesAI | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 初始化销售AI
  useEffect(() => {
    const ai = createSalesAI();
    setSalesAI(ai);
    
    // 开始对话
    const greeting = ai.startConversation();
    setMessages(ai.getConversationHistory());
    
    // 自动滚动到底部
    setTimeout(() => {
      scrollToBottom();
    }, 100);
  }, []);

  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 处理发送消息
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim() || !salesAI || isTyping) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    
    // 添加用户消息
    const newUserMessage: Message = {
      role: 'customer',
      content: userMessage,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);

    // 模拟AI思考时间
    setTimeout(() => {
      if (salesAI) {
        const aiResponse = salesAI.processCustomerMessage(userMessage);
        const newMessages = salesAI.getConversationHistory();
        setMessages(newMessages);
        setIsTyping(false);
        
        // 如果有推荐产品，可以显示产品卡片
        const recommendedProducts = salesAI.getRecommendedProducts();
        if (recommendedProducts.length > 0) {
          // 这里可以在UI上高亮显示推荐产品
        }
      }
    }, 1000 + Math.random() * 1000); // 1-2秒的随机延迟
  };

  // 快速回复按钮
  const quickReplies = [
    "我今年48岁，最近总感觉疲劳",
    "有关节疼痛的问题",
    "睡眠质量不好，容易醒",
    "推荐一款增强免疫力的产品",
    "产品价格是多少？",
    "效果怎么样？",
    "怎么购买？"
  ];

  const handleQuickReply = (reply: string) => {
    setInputValue(reply);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // 格式化时间
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // 处理添加到购物车
  const handleAddToCart = (product: Product) => {
    if (onAddToCart) {
      onAddToCart(product);
      
      // 发送确认消息
      if (salesAI) {
        const confirmMessage = `好的，已为您将${product.name}加入购物车。您还需要其他产品吗？`;
        const aiResponse = salesAI.processCustomerMessage(confirmMessage);
        setMessages(salesAI.getConversationHistory());
      }
    }
  };

  // 处理查看产品详情
  const handleViewProduct = (product: Product) => {
    if (onViewProduct) {
      onViewProduct(product);
    }
  };

  return (
    <>
      {/* 浮动按钮 */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 transition-all duration-300 flex items-center justify-center group"
        aria-label="打开销售助手"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
          新
        </span>
        <span className="absolute right-16 bg-gray-800 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          专属健康顾问
        </span>
      </button>

      {/* 聊天窗口 */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center sm:p-0">
          {/* 遮罩层 */}
          <div 
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          {/* 聊天容器 */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] sm:max-h-[85vh] flex flex-col overflow-hidden">
            {/* 头部 */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">专属健康顾问 - 小健</h3>
                  <p className="text-sm text-white/80">15年专业经验 • 10万+客户好评</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 transition-colors"
                aria-label="关闭聊天"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* 消息区域 */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`mb-4 ${message.role === 'assistant' ? 'text-left' : 'text-right'}`}
                >
                  <div className="flex items-start space-x-2">
                    {message.role === 'assistant' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <Bot className="w-5 h-5 text-red-600" />
                      </div>
                    )}
                    
                    <div className={`max-w-[80%] ${message.role === 'assistant' ? '' : 'ml-auto'}`}>
                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          message.role === 'assistant'
                            ? 'bg-white border border-gray-200 text-gray-800'
                            : 'bg-red-600 text-white'
                        }`}
                      >
                        <div className="whitespace-pre-wrap">{message.content}</div>
                        {message.role === 'assistant' && (
                          <div className="mt-2 pt-2 border-t border-gray-100">
                            <div className="flex items-center text-xs text-gray-500">
                              <Package className="w-3 h-3 mr-1" />
                              <span>专业健康顾问</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className={`text-xs text-gray-500 mt-1 ${message.role === 'assistant' ? 'text-left pl-2' : 'text-right pr-2'}`}>
                        {formatTime(message.timestamp)}
                      </div>
                    </div>

                    {message.role === 'customer' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* 正在输入指示器 */}
              {isTyping && (
                <div className="mb-4 text-left">
                  <div className="flex items-start space-x-2">
                    <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <Bot className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">小健正在思考...</div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* 快速回复区域 */}
            <div className="px-4 py-2 border-t border-gray-200 bg-gray-50">
              <div className="flex flex-wrap gap-2 mb-2">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>

            {/* 输入区域 */}
            <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4">
              <div className="flex space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="输入您的问题或健康困扰..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={isTyping || !inputValue.trim()}
                  className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="发送消息"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="text-xs text-gray-500 mt-2 text-center">
                按Enter发送 • 专业的AI健康顾问为您服务
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 推荐产品展示（如果AI推荐了产品） */}
      {salesAI && salesAI.getRecommendedProducts().length > 0 && isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-xl shadow-xl border border-gray-200 p-4 max-w-xs">
          <h4 className="font-bold text-gray-800 mb-2 flex items-center">
            <Package className="w-4 h-4 mr-2 text-red-600" />
            为您推荐
          </h4>
          {salesAI.getRecommendedProducts().slice(0, 2).map((product) => (
            <div key={product.id} className="mb-3 last:mb-0">
              <div className="flex items-center space-x-3">
                <div className="relative w-12 h-12 flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = document.getElementById(`image-fallback-${product.id}`);
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div 
                    id={`image-fallback-${product.id}`}
                    className="hidden absolute inset-0 bg-gradient-to-br from-red-100 to-red-200 rounded-lg flex items-center justify-center"
                  >
                    <Package className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="font-medium text-sm text-gray-800 truncate">{product.name}</h5>
                  <p className="text-xs text-gray-600 line-clamp-2">{product.shortDesc}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-red-600 font-bold whitespace-nowrap">¥{product.price}</span>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleViewProduct(product)}
                        className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-700 whitespace-nowrap"
                      >
                        详情
                      </button>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="text-xs px-2 py-1 bg-red-100 hover:bg-red-200 rounded text-red-600 flex items-center whitespace-nowrap"
                      >
                        <ShoppingCart className="w-3 h-3 mr-1" />
                        加购
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default SalesAssistant;