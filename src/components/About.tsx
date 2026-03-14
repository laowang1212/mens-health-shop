import { Shield, Award, Truck, HeadphonesIcon } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: '正品保证',
      description: '所有产品均为正品，支持官方防伪查询',
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: '品质保证',
      description: '通过严格的质量检测，符合国家标准',
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: '全国包邮',
      description: '全国范围内包邮，快速送达',
    },
    {
      icon: <HeadphonesIcon className="h-8 w-8" />,
      title: '售后无忧',
      description: '专业客服团队，随时为您服务',
    },
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            为什么选择我们
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            15年专注男性健康，值得信赖的专业品牌
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              关于我们
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                男性健康生活馆成立于2009年，专注于40-65岁男性的健康管理。我们的团队由经验丰富的医学专家、营养师和健康顾问组成，致力于为中年男性提供科学、专业的健康解决方案。
              </p>
              <p>
                15年来，我们已服务超过10万名客户，帮助无数男性重获健康活力。所有产品均经过严格的质量检测，确保安全有效。我们相信，健康的身体是事业成功和家庭幸福的基础。
              </p>
              <p>
                不仅仅是销售产品，我们更关注您的整体健康。我们的专业顾问团队会根据您的个人情况，提供个性化的健康建议和产品搭配方案。
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6">我们的承诺</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span>所有产品均通过GMP认证</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span>100%正品保证，假一赔十</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span>专业健康顾问一对一服务</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span>7天无理由退换货</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span>终身会员享受专属优惠</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
