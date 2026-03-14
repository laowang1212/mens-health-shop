export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">男性健康生活馆</h2>
            <p className="text-gray-400 mb-6 max-w-md">
              专为40-65岁男性打造的专业保健品商城，提供科学、安全的健康解决方案，帮助您重获健康活力。
            </p>
            <div className="flex space-x-4 text-sm text-gray-400">
              <span>✓ 正品保证</span>
              <span>✓ 全国包邮</span>
              <span>✓ 售后无忧</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-white transition-colors">
                  首页
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-400 hover:text-white transition-colors">
                  产品中心
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                  关于我们
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  联系我们
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">联系方式</h3>
            <ul className="space-y-2 text-gray-400">
              <li>咨询热线：400-888-8888</li>
              <li>电子邮箱：service@menshealth.com</li>
              <li>地址：北京市朝阳区健康路888号</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 男性健康生活馆. 保留所有权利.</p>
          <p className="mt-2">
            本网站仅提供健康产品信息，不构成医疗建议。如有健康问题请咨询专业医生。
          </p>
        </div>
      </div>
    </footer>
  );
}
