import React, { useState } from 'react';
import { MessageCircle, Bot, User, Package, ShoppingCart, Check, AlertCircle } from 'lucide-react';
import { useSalesAI } from '../hooks/useSalesAI';

// 销售AI使用示例组件
export const SalesAIExample: React.FC = () => {
  const [cart, setCart] = useState<Array<{ product: any; quantity: number }>>([]);
  const { salesAI, messages, isTyping, sendMessage, getRecommendedProducts } = useSalesAI((product) => {
    // 添加到购物车的回调
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  });

  const exampleConversations = [
    {
      title: "中年疲劳客户",
      steps: [
        { speaker: "客户", text: "我今年48岁，最近总感觉疲劳" },
        { speaker: "AI", text: "您好！根据您的描述，我为您推荐活力源精力胶囊，专门解决中年男性精力不足问题。" }
      ]
    },
    {
      title: "关节问题客户",
      steps: [
        { speaker: "客户", text: "我膝盖经常疼，上下楼梯困难" },
        { speaker: "AI", text: "针对关节问题，我推荐关节康软骨素，含有软骨素和氨糖，能有效修复软骨、缓解疼痛。" }
      ]
    },
    {
      title: "价格疑虑客户",
      steps: [
        { speaker: "客户", text: "这个产品价格有点贵" },
        { speaker: "AI", text: "我理解价格考虑。我们的产品都是高品质原料，现在有优惠价，而且健康投资是最值得的。" }
      ]
    }
  ];

  const quickActions = [
    { text: "测试疲劳咨询", emoji: "😴" },
    { text: "测试关节问题", emoji: "🦵" },
    { text: "测试睡眠问题", emoji: "😴" },
    { text: "测试价格异议", emoji: "💰" },
    { text: "测试购买流程", emoji: "🛒" }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">销售AI功能示例</h1>
        <p className="text-gray-600">展示销售AI的核心功能和实际应用场景</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* 左侧：功能说明 */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <Bot className="w-5 h-5 mr-2 text-red-600" />
              核心功能
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 mr-2 text-green-500" />
                智能需求分析
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 mr-2 text-green-500" />
                精准产品推荐
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 mr-2 text-green-500" />
                专业销售话术
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 mr-2 text-green-500" />
                一键购物集成
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-yellow-500" />
              使用提示
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• 提供准确的年龄和症状信息</p>
              <p>• AI会自动识别关键词并推荐产品</p>
              <p>• 可以询问价格、效果、安全性等问题</p>
              <p>• 直接点击推荐产品的"加购"按钮</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-gray-800 mb-4">购物车</h3>
            {cart.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-4">购物车为空</p>
            ) : (
              <div className="space-y-2">
                {cart.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm text-gray-700">{item.product.name}</span>
                    <span className="text-sm text-red-600 font-medium">×{item.quantity}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 中间：聊天演示 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* 聊天头部 */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">专属健康顾问 - 小健</h3>
                  <p className="text-sm text-white/80">演示模式 • 点击快速操作开始对话</p>
                </div>
              </div>
            </div>

            {/* 聊天内容 */}
            <div className="p-4 h-96 overflow-y-auto bg-gray-50">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <MessageCircle className="w-12 h-12 mb-4 text-gray-300" />
                  <p>点击下方的快速操作开始对话</p>
                  <p className="text-sm mt-2">AI将根据您的输入推荐合适的产品</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.role === 'assistant' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          msg.role === 'assistant'
                            ? 'bg-white border border-gray-200'
                            : 'bg-red-600 text-white'
                        }`}
                      >
                        <div className="flex items-center mb-1">
                          {msg.role === 'assistant' ? (
                            <Bot className="w-4 h-4 mr-2 text-red-600" />
                          ) : (
                            <User className="w-4 h-4 mr-2 text-white" />
                          )}
                          <span className="text-xs font-medium">
                            {msg.role === 'assistant' ? 'AI健康顾问' : '客户'}
                          </span>
                        </div>
                        <div className="text-sm whitespace-pre-wrap">{msg.content}</div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">AI正在思考...</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 快速操作 */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex flex-wrap gap-2 mb-3">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      const testInputs = [
                        "我今年48岁，最近总感觉疲劳",
                        "我膝盖经常疼，上下楼梯困难",
                        "睡眠质量不好，容易醒",
                        "这个产品价格有点贵",
                        "好的，我想买一瓶试试"
                      ];
                      sendMessage(testInputs[index]);
                    }}
                    className="flex items-center px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-sm transition-colors"
                  >
                    <span className="mr-2">{action.emoji}</span>
                    {action.text}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 推荐产品展示 */}
          {getRecommendedProducts().length > 0 && (
            <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2 text-red-600" />
                AI推荐的产品
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getRecommendedProducts().slice(0, 4).map((product) => (
                  <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-lg flex items-center justify-center">
                        <Package className="w-8 h-8 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 text-sm">{product.name}</h4>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{product.shortDesc}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-red-600 font-bold">¥{product.price}</span>
                          <button
                            onClick={() => {
                              setCart(prev => [...prev, { product, quantity: 1 }]);
                            }}
                            className="flex items-center text-xs px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded"
                          >
                            <ShoppingCart className="w-3 h-3 mr-1" />
                            加入演示购物车
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 示例对话 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="font-bold text-gray-800 mb-4">示例对话场景</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {exampleConversations.map((conversation, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-gray-800 mb-3">{conversation.title}</h4>
              <div className="space-y-3">
                {conversation.steps.map((step, stepIndex) => (
                  <div key={stepIndex}>
                    <div className="flex items-center mb-1">
                      <div className={`w-2 h-2 rounded-full mr-2 ${step.speaker === 'AI' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                      <span className="text-xs font-medium text-gray-600">{step.speaker}</span>
                    </div>
                    <p className="text-sm text-gray-700 pl-4">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 技术信息 */}
      <div className="mt-6 bg-gray-50 rounded-xl p-6">
        <h3 className="font-bold text-gray-800 mb-4">技术实现</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">核心组件</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>• SalesAssistant.tsx - 主聊天界面组件</li>
              <li>• salesKnowledge.ts - AI逻辑和知识库</li>
              <li>• useSalesAI.ts - React Hook封装</li>
              <li>• SalesAssistantDemo.tsx - 演示页面组件</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">技术特点</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>• 基于规则的智能对话系统</li>
              <li>• 完全离线运行，保护隐私</li>
              <li>• 响应式设计，适配所有设备</li>
              <li>• TypeScript类型安全</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesAIExample;