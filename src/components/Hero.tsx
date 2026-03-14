import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-gray-900 to-primary-900 text-white py-20 lg:py-32">
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            重塑健康活力
            <br />
            <span className="text-primary-400">绽放中年魅力</span>
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
            专为40-65岁男性打造的专业保健品
            <br />
            提升精力 · 增强免疫 · 守护健康
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#products"
              className="btn-primary bg-primary-600 hover:bg-primary-700 inline-flex items-center"
            >
              <span>立即选购</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="tel:400-888-8888"
              className="btn-secondary text-white border-white hover:bg-white hover:text-primary-700"
            >
              咨询专家
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-2">10万+</div>
              <div className="text-gray-300">满意客户</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-2">98%</div>
              <div className="text-gray-300">好评率</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-2">15年</div>
              <div className="text-gray-300">专业经验</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-2">100%</div>
              <div className="text-gray-300">正品保证</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-16 text-gray-50"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,32 C360,64 720,0 1080,32 C1260,48 1380,16 1440,0 L1440,64 L0,64 Z" />
        </svg>
      </div>
    </section>
  );
}
