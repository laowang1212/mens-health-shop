import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 保存到本地存储
    const { saveMessage } = await import('../data/messages');
    saveMessage(formData);

    // 显示成功提示
    setShowSuccess(true);

    // 清空表单
    setFormData({ name: '', phone: '', message: '' });

    // 3秒后隐藏成功提示
    setTimeout(() => {
      setShowSuccess(false);
      setIsSubmitting(false);
    }, 3000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            联系我们
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            专业健康顾问随时为您服务
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">联系方式</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">咨询热线</h4>
                  <a
                    href="tel:400-888-8888"
                    className="text-lg text-primary-600 hover:text-primary-700 font-medium"
                  >
                    400-888-8888
                  </a>
                  <p className="text-sm text-gray-500">工作日 9:00-18:00</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">电子邮箱</h4>
                  <a
                    href="mailto:service@menshealth.com"
                    className="text-lg text-primary-600 hover:text-primary-700 font-medium"
                  >
                    service@menshealth.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">公司地址</h4>
                  <p className="text-gray-600">北京市朝阳区健康路888号</p>
                  <p className="text-gray-600">男性健康大厦18层</p>
                </div>
              </div>
            </div>

            {/* 快速联系按钮 */}
            <div className="mt-8 space-y-3">
              <a
                href="tel:400-888-8888"
                className="block w-full text-center btn-primary"
              >
                📞 立即拨打咨询热线
              </a>
              <a
                href="mailto:service@menshealth.com"
                className="block w-full text-center btn-secondary"
              >
                ✉️ 发送邮件咨询
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">在线咨询</h3>

            {/* Success Message */}
            {showSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-900">提交成功！</p>
                  <p className="text-sm text-green-700">
                    我们将在24小时内回复您的咨询
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  您的姓名
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="请输入您的姓名"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  联系电话
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  pattern="[0-9]{11}"
                  title="请输入11位手机号"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="请输入您的手机号"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  咨询内容
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  minLength={10}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                  placeholder="请描述您的健康需求或问题（至少10个字）"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? '提交中...' : '提交咨询'}
              </button>
              <p className="text-sm text-gray-500 text-center">
                我们将在24小时内回复您的咨询
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
