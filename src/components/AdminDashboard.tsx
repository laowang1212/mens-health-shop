import { useState, useEffect } from 'react';
import { Message, getMessages, updateMessage, deleteMessage } from '../data/messages';
import { MessageSquare, Check, Trash2, Clock, Reply, X } from 'lucide-react';

export default function AdminDashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'replied'>('all');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = () => {
    setMessages(getMessages());
  };

  const handleReply = () => {
    if (selectedMessage && replyText.trim()) {
      updateMessage(selectedMessage.id, replyText);
      setSelectedMessage(null);
      setReplyText('');
      loadMessages();
      alert('回复已保存！');
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('确定要删除这条消息吗？')) {
      deleteMessage(id);
      loadMessages();
    }
  };

  const filteredMessages = messages.filter(m => {
    if (filter === 'all') return true;
    return m.status === filter;
  });

  const pendingCount = messages.filter(m => m.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                客服消息管理后台
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                管理和回复用户咨询
              </p>
            </div>
            <a
              href="/"
              className="btn-secondary"
            >
              返回网站首页
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">总消息数</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {messages.length}
                </p>
              </div>
              <MessageSquare className="h-12 w-12 text-primary-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">待回复</p>
                <p className="text-3xl font-bold text-orange-600 mt-1">
                  {pendingCount}
                </p>
              </div>
              <Clock className="h-12 w-12 text-orange-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">已回复</p>
                <p className="text-3xl font-bold text-green-600 mt-1">
                  {messages.length - pendingCount}
                </p>
              </div>
              <Check className="h-12 w-12 text-green-600" />
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              全部消息 ({messages.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === 'pending'
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              待回复 ({pendingCount})
            </button>
            <button
              onClick={() => setFilter('replied')}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === 'replied'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              已回复 ({messages.length - pendingCount})
            </button>
          </div>
        </div>

        {/* Messages List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {filteredMessages.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg">暂无消息</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredMessages
                .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                .map((message) => (
                  <div
                    key={message.id}
                    className={`p-6 hover:bg-gray-50 transition-colors ${
                      message.status === 'pending' ? 'bg-orange-50' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {message.name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            message.status === 'pending'
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {message.status === 'pending' ? '待回复' : '已回复'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          📞 {message.phone}
                        </p>
                        <p className="text-gray-700 whitespace-pre-wrap">
                          {message.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-3">
                          🕐 {message.createdAt.toLocaleString('zh-CN')}
                        </p>

                        {message.reply && (
                          <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                            <div className="flex items-center mb-2">
                              <Reply className="h-4 w-4 text-green-600 mr-2" />
                              <span className="text-sm font-semibold text-green-900">
                                已回复
                              </span>
                            </div>
                            <p className="text-sm text-green-800 whitespace-pre-wrap">
                              {message.reply}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => setSelectedMessage(message)}
                          className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                          title="回复"
                        >
                          <Reply className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(message.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Reply Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-xl font-bold text-gray-900">
                回复消息
              </h2>
              <button
                onClick={() => setSelectedMessage(null)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  用户咨询：
                </h3>
                <p className="text-gray-700">{selectedMessage.message}</p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  回复内容
                </label>
                <textarea
                  rows={6}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="请输入回复内容..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleReply}
                  disabled={!replyText.trim()}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  发送回复
                </button>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="btn-secondary"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
