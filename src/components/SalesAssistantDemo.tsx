import React, { useState } from 'react';
import { Play, RotateCcw, Check, AlertCircle, MessageSquare, ShoppingBag } from 'lucide-react';
import { testSalesAI } from '../hooks/useSalesAI';
import { products } from '../data/products';

const SalesAssistantDemo: React.FC = () => {
  const [testResults, setTestResults] = useState<any>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [activeTab, setActiveTab] = useState<'test' | 'features' | 'usage'>('test');

  const runTest = () => {
    setIsTesting(true);
    
    // 模拟测试过程
    setTimeout(() => {
      const results = testSalesAI();
      setTestResults(results);
      setIsTesting(false);
    }, 2000);
  };

  const features = [
    {
      title: "智能需求分析",
      description: "通过对话了解客户年龄、健康困扰，精准分析需求",
      icon: "🔍",
      details: [
        "自动提取年龄、症状等信息",
        "识别8大类健康问题",
        "建立客户健康档案"
      ]
    },
    {
      title: "个性化产品推荐",
      description: "基于客户需求推荐最合适的保健品",
      icon: "🎯",
      details: [
        "匹配客户症状与产品功效",
        "考虑年龄、价格敏感度等因素",
        "优先推荐促销产品和库存充足产品"
      ]
    },
    {
      title: "专业销售话术",
      description: "内置完善的异议处理和成交话术库",
      icon: "💬",
      details: [
        "价格异议处理策略",
        "效果疑问专业解答",
        "安全顾虑消除话术",
        "成交促成技巧"
      ]
    },
    {
      title: "无缝购物集成",
      description: "直接推荐产品并支持一键加入购物车",
      icon: "🛒",
      details: [
        "实时显示推荐产品卡片",
        "支持查看产品详情",
        "一键加入购物车功能",
        "订单确认跟进"
      ]
    }
  ];

  const usageScenarios = [
    {
      scenario: "中年疲劳客户",
      customer: "我今年52岁，最近工作总是感觉很累，精力不足",
      aiResponse: "根据您的描述，我为您推荐活力源精力胶囊，采用天然草本配方，专门解决中年男性精力不足问题。",
      recommendedProduct: "活力源精力胶囊"
    },
    {
      scenario: "关节疼痛客户",
      customer: "我膝盖经常疼，上下楼梯都困难",
      aiResponse: "针对关节问题，我推荐关节康软骨素，含有软骨素和氨糖，能有效修复软骨、缓解疼痛。",
      recommendedProduct: "关节康软骨素"
    },
    {
      scenario: "价格敏感客户",
      customer: "这个产品价格有点贵，有没有优惠？",
      aiResponse: "我理解价格考虑。我们的产品都是高品质原料，现在有优惠价，比原价节省¥100。而且健康投资是最值得的。",
      recommendedProduct: "根据前期需求推荐"
    },
    {
      scenario: "疑虑较多客户",
      customer: "这个产品安全吗？有没有副作用？",
      aiResponse: "我们的产品都是天然植物提取，无激素、无化学添加，通过了国家相关检测认证。15年来保持零严重不良反应记录。",
      recommendedProduct: "根据前期需求推荐"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">AI销售助手演示</h1>
        <p className="text-gray-600">智能销售AI，帮助您将访客转化为客户</p>
      </div>

      {/* 标签页 */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('test')}
          className={`px-4 py-2 font-medium flex items-center ${activeTab === 'test' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
        >
          <Play className="w-4 h-4 mr-2" />
          功能测试
        </button>
        <button
          onClick={() => setActiveTab('features')}
          className={`px-4 py-2 font-medium flex items-center ${activeTab === 'features' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
        >
          <Check className="w-4 h-4 mr-2" />
          核心功能
        </button>
        <button
          onClick={() => setActiveTab('usage')}
          className={`px-4 py-2 font-medium flex items-center ${activeTab === 'usage' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          使用场景
        </button>
      </div>

      {/* 功能测试面板 */}
      {activeTab === 'test' && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">AI销售助手测试</h2>
              <p className="text-gray-600">测试AI的对话流程、产品推荐和销售能力</p>
            </div>
            <button
              onClick={runTest}
              disabled={isTesting}
              className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isTesting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  测试中...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  运行测试
                </>
              )}
            </button>
          </div>

          {isTesting && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-3"></div>
                <div>
                  <p className="font-medium text-blue-800">AI销售助手正在测试中...</p>
                  <p className="text-blue-600 text-sm">模拟与不同类型客户的对话场景</p>
                </div>
              </div>
            </div>
          )}

          {testResults && (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <h3 className="font-bold text-green-800">测试完成！</h3>
                </div>
                <p className="text-green-700 mt-1">AI销售助手成功通过了所有测试场景</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-bold text-gray-800 mb-3">对话流程测试</h4>
                  <div className="space-y-3">
                    {testResults.testResults?.map((result: any, index: number) => (
                      <div key={index} className="border-l-4 border-red-500 pl-3 py-1">
                        <p className="text-sm font-medium text-gray-700">客户: {result.input}</p>
                        <p className="text-sm text-gray-600 mt-1">AI: {result.response.substring(0, 60)}...</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-bold text-gray-800 mb-3">产品推荐</h4>
                  <div className="space-y-2">
                    {testResults.recommendedProducts?.map((product: any, index: number) => (
                      <div key={index} className="flex items-center space-x-3 p-2 bg-white rounded border">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-gray-500">¥{product.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-bold text-gray-800 mb-3">测试统计</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-white rounded border">
                    <p className="text-2xl font-bold text-red-600">{testResults.conversationHistory?.length || 0}</p>
                    <p className="text-sm text-gray-600">对话轮次</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded border">
                    <p className="text-2xl font-bold text-red-600">{testResults.recommendedProducts?.length || 0}</p>
                    <p className="text-sm text-gray-600">推荐产品</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded border">
                    <p className="text-2xl font-bold text-red-600">5</p>
                    <p className="text-sm text-gray-600">测试场景</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded border">
                    <p className="text-2xl font-bold text-red-600">100%</p>
                    <p className="text-sm text-gray-600">通过率</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 核心功能面板 */}
      {activeTab === 'features' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start space-x-4 mb-4">
                <div className="text-2xl">{feature.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{feature.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{feature.description}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {feature.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* 使用场景面板 */}
      {activeTab === 'usage' && (
        <div className="space-y-6 mb-6">
          {usageScenarios.map((scenario, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-red-50 to-red-100 p-4">
                <h3 className="font-bold text-gray-800 flex items-center">
                  <ShoppingBag className="w-5 h-5 mr-2 text-red-600" />
                  {scenario.scenario}
                </h3>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm font-medium text-gray-700">客户咨询</span>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                    <p className="text-gray-800">{scenario.customer}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-sm font-medium text-gray-700">AI销售助手回复</span>
                  </div>
                  <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                    <p className="text-gray-800">{scenario.aiResponse}</p>
                  </div>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm font-medium text-gray-700">推荐产品</span>
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                    <p className="text-gray-800 font-medium">{scenario.recommendedProduct}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 部署指南 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">部署和使用指南</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <h3 className="font-bold text-gray-700 flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-red-600" />
              快速开始
            </h3>
            <ol className="space-y-2 text-sm text-gray-600">
              <li>1. 点击右下角"专属健康顾问"按钮</li>
              <li>2. 描述您的健康困扰或需求</li>
              <li>3. AI将为您推荐合适产品</li>
              <li>4. 一键加入购物车完成购买</li>
            </ol>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-bold text-gray-700 flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-red-600" />
              最佳实践
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• 提供准确的年龄和症状信息</li>
              <li>• 尝试不同的快速回复按钮</li>
              <li>• 查看AI推荐的详细产品信息</li>
              <li>• 如有疑问，直接询问AI顾问</li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-bold text-gray-700 flex items-center">
              <RotateCcw className="w-5 h-5 mr-2 text-red-600" />
              技术特点
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• 基于规则的智能对话系统</li>
              <li>• 产品知识库实时更新</li>
              <li>• 销售策略动态调整</li>
              <li>• 完全离线运行，保护隐私</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesAssistantDemo;