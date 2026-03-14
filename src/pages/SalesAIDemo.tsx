import React from 'react';
import SalesAssistantDemo from '../components/SalesAssistantDemo';
import Header from '../components/Header';
import Footer from '../components/Footer';

const SalesAIDemo: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header cartCount={0} onCartClick={() => {}} />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* 介绍部分 */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              AI销售助手 - 您的24/7智能销售员工
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              专为男性健康生活馆设计的智能销售AI，能够理解客户需求、推荐产品、处理异议，帮助您将访客转化为客户
            </p>
            <div className="inline-flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              <span className="font-medium">实时在线，随时为您服务</span>
            </div>
          </div>

          {/* 主要功能展示 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-red-600 text-4xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">智能对话</h3>
              <p className="text-gray-600 mb-6">
                基于规则的智能对话系统，能够理解自然语言，进行多轮对话，准确识别客户需求
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>需求分析和症状识别</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>个性化问题询问</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>上下文理解和记忆</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-red-600 text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">精准推荐</h3>
              <p className="text-gray-600 mb-6">
                基于客户年龄、症状、预算等多维度信息，智能推荐最合适的保健品
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>8大类产品匹配算法</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>促销和库存优化</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>多产品组合推荐</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-red-600 text-4xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">销售转化</h3>
              <p className="text-gray-600 mb-6">
                专业的销售话术和异议处理策略，有效提高转化率和客单价
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>价格异议专业处理</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>效果和安全疑虑解答</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>成交促成和跟进</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 演示组件 */}
          <div className="mb-12">
            <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-1 mb-8">
              <div className="bg-white rounded-xl p-2">
                <div className="border-4 border-dashed border-gray-200 rounded-lg p-8 text-center">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">AI销售助手演示</h2>
                  <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                    以下演示展示了AI销售助手的完整功能，包括对话测试、功能展示和使用场景
                  </p>
                  <SalesAssistantDemo />
                </div>
              </div>
            </div>
          </div>

          {/* 统计数据 */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">AI销售助手优势</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-red-600 mb-2">24/7</div>
                <p className="text-gray-700 font-medium">全天候在线</p>
                <p className="text-gray-500 text-sm mt-1">无休息时间，随时服务客户</p>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-red-600 mb-2">0</div>
                <p className="text-gray-700 font-medium">人力成本</p>
                <p className="text-gray-500 text-sm mt-1">无需雇佣额外销售人员</p>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-red-600 mb-2">30%+</div>
                <p className="text-gray-700 font-medium">转化率提升</p>
                <p className="text-gray-500 text-sm mt-1">基于AI的精准推荐和销售</p>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-red-600 mb-2">8</div>
                <p className="text-gray-700 font-medium">产品分类</p>
                <p className="text-gray-500 text-sm mt-1">覆盖男性健康全方位需求</p>
              </div>
            </div>
          </div>

          {/* 如何集成 */}
          <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">如何集成到您的网站</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-700 mb-4">技术集成</h3>
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                    <div>
                      <p className="font-medium text-gray-800">导入销售AI组件</p>
                      <p className="text-gray-600 text-sm mt-1">在App.tsx中引入SalesAssistant组件</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                    <div>
                      <p className="font-medium text-gray-800">配置回调函数</p>
                      <p className="text-gray-600 text-sm mt-1">设置添加到购物车和查看详情的回调</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                    <div>
                      <p className="font-medium text-gray-800">自定义样式</p>
                      <p className="text-gray-600 text-sm mt-1">根据品牌风格调整AI助手外观</p>
                    </div>
                  </li>
                </ol>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-700 mb-4">业务配置</h3>
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                    <div>
                      <p className="font-medium text-gray-800">更新产品知识库</p>
                      <p className="text-gray-600 text-sm mt-1">在salesKnowledge.ts中添加新产品信息</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                    <div>
                      <p className="font-medium text-gray-800">优化销售话术</p>
                      <p className="text-gray-600 text-sm mt-1">根据实际销售经验调整对话策略</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                    <div>
                      <p className="font-medium text-gray-800">监控和分析</p>
                      <p className="text-gray-600 text-sm mt-1">跟踪AI助手的销售表现和转化数据</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SalesAIDemo;