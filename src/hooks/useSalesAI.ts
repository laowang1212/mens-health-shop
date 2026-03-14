import { useState, useCallback } from 'react';
import { createSalesAI, SalesAI, Message, Product } from '../data/salesKnowledge';

interface UseSalesAIReturn {
  salesAI: SalesAI | null;
  messages: Message[];
  isTyping: boolean;
  sendMessage: (message: string) => void;
  startNewConversation: () => void;
  getRecommendedProducts: () => Product[];
  addToCartFromAI: (product: Product) => void;
}

export const useSalesAI = (onAddToCart?: (product: Product) => void): UseSalesAIReturn => {
  const [salesAI, setSalesAI] = useState<SalesAI | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // 初始化销售AI
  const initializeAI = useCallback(() => {
    const ai = createSalesAI();
    setSalesAI(ai);
    
    // 开始对话
    const greeting = ai.startConversation();
    setMessages(ai.getConversationHistory());
    
    return ai;
  }, []);

  // 发送消息
  const sendMessage = useCallback((message: string) => {
    if (!message.trim()) return;

    let ai = salesAI;
    if (!ai) {
      ai = initializeAI();
    }

    // 添加用户消息到本地状态
    const newUserMessage: Message = {
      role: 'customer',
      content: message,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);

    // 模拟AI思考时间（随机1-2秒）
    const thinkingTime = 1000 + Math.random() * 1000;

    setTimeout(() => {
      if (ai) {
        const aiResponse = ai.processCustomerMessage(message);
        const newMessages = ai.getConversationHistory();
        setMessages(newMessages);
        setIsTyping(false);
        setSalesAI(ai);
      }
    }, thinkingTime);
  }, [salesAI, initializeAI]);

  // 开始新对话
  const startNewConversation = useCallback(() => {
    const ai = initializeAI();
    setSalesAI(ai);
  }, [initializeAI]);

  // 获取推荐产品
  const getRecommendedProducts = useCallback(() => {
    return salesAI?.getRecommendedProducts() || [];
  }, [salesAI]);

  // 从AI推荐添加到购物车
  const addToCartFromAI = useCallback((product: Product) => {
    if (onAddToCart) {
      onAddToCart(product);
      
      // 通知AI用户已添加产品到购物车
      if (salesAI) {
        const confirmMessage = `用户已将${product.name}加入购物车`;
        salesAI.processCustomerMessage(confirmMessage);
        setMessages(salesAI.getConversationHistory());
      }
    }
  }, [onAddToCart, salesAI]);

  return {
    salesAI,
    messages,
    isTyping,
    sendMessage,
    startNewConversation,
    getRecommendedProducts,
    addToCartFromAI
  };
};

// 销售AI测试工具
export const testSalesAI = () => {
  const ai = createSalesAI();
  
  console.log('=== 销售AI测试开始 ===');
  
  // 测试1: 开始对话
  const greeting = ai.startConversation();
  console.log('测试1 - AI问候:', greeting);
  
  // 测试2: 处理客户消息
  const testCases = [
    { input: '我今年50岁，最近总感觉疲劳', desc: '中年疲劳问题' },
    { input: '有关节疼痛的问题', desc: '关节问题' },
    { input: '价格有点贵', desc: '价格异议' },
    { input: '效果怎么样？', desc: '效果疑问' },
    { input: '好的，我买一瓶试试', desc: '购买意向' }
  ];
  
  testCases.forEach((testCase, index) => {
    const response = ai.processCustomerMessage(testCase.input);
    console.log(`测试${index + 2} - ${testCase.desc}:`);
    console.log(`  客户: ${testCase.input}`);
    console.log(`  AI: ${response}`);
    console.log(`  当前步骤: ${ai.getCurrentStep()}`);
  });
  
  // 测试3: 推荐产品
  const recommendedProducts = ai.getRecommendedProducts();
  console.log('测试3 - 推荐产品:', recommendedProducts.map(p => p.name));
  
  // 测试4: 对话历史
  const history = ai.getConversationHistory();
  console.log('测试4 - 对话历史长度:', history.length);
  
  console.log('=== 销售AI测试结束 ===');
  
  return {
    greeting,
    testResults: testCases.map(tc => ({
      input: tc.input,
      response: ai.processCustomerMessage(tc.input)
    })),
    recommendedProducts,
    conversationHistory: history
  };
};