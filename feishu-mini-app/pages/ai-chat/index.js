// pages/ai-chat/index.js - AI聊天页面
const app = getApp();

Page({
  data: {
    // 聊天相关数据
    messages: [],
    inputValue: '',
    isTyping: false,
    scrollTop: 0,
    
    // 快速回复
    quickReplies: [
      "我今年48岁，最近总感觉疲劳",
      "有关节疼痛的问题",
      "睡眠质量不好，容易醒",
      "推荐一款增强免疫力的产品",
      "产品价格是多少？",
      "效果怎么样？"
    ],
    
    // 推荐产品
    recommendedProducts: [],
    showRecommendations: false,
    
    // 页面状态
    isConnected: true,
    unreadCount: 0
  },

  // 页面加载
  onLoad(options) {
    console.log('AI聊天页面加载', options);
    
    // 初始化聊天
    this.initChat();
    
    // 加载历史消息
    this.loadConversationHistory();
  },

  // 页面显示
  onShow() {
    // 检查网络连接
    this.checkConnection();
  },

  // 初始化聊天
  initChat() {
    // 添加欢迎消息
    const welcomeMessage = {
      id: Date.now(),
      role: 'assistant',
      content: '您好！欢迎来到男性健康生活馆，我是您的专属健康顾问小健。很高兴为您服务！请问您今天想了解哪方面的健康产品呢？',
      timestamp: new Date().toLocaleTimeString(),
      avatar: '/images/ai-avatar.png'
    };

    this.setData({
      messages: [welcomeMessage]
    });
  },

  // 加载对话历史
  loadConversationHistory() {
    const history = app.globalData.conversationHistory || [];
    if (history.length > 0) {
      const formattedHistory = history.map(msg => ({
        id: Date.now() + Math.random(),
        role: msg.role,
        content: msg.content,
        timestamp: new Date(msg.timestamp).toLocaleTimeString(),
        avatar: msg.role === 'assistant' ? '/images/ai-avatar.png' : '/images/user-avatar.png'
      }));

      this.setData({
        messages: formattedHistory
      });
    }
  },

  // 发送消息
  async sendMessage() {
    const { inputValue } = this.data;
    if (!inputValue.trim() || this.data.isTyping) return;

    // 添加用户消息
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date().toLocaleTimeString(),
      avatar: '/images/user-avatar.png'
    };

    const newMessages = [...this.data.messages, userMessage];
    this.setData({
      messages: newMessages,
      inputValue: '',
      isTyping: true,
      scrollTop: 99999 // 滚动到底部
    });

    // 处理AI响应
    try {
      const aiResponse = await this.getAIResponse(inputValue.trim());
      
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString(),
        avatar: '/images/ai-avatar.png'
      };

      this.setData({
        messages: [...newMessages, aiMessage],
        isTyping: false,
        scrollTop: 99999
      });

      // 检查是否有产品推荐
      this.checkForProductRecommendations(aiResponse);

      // 保存到全局历史
      this.saveToHistory(userMessage, aiMessage);

    } catch (error) {
      console.error('发送消息失败', error);
      
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: '抱歉，我遇到了一些问题。请稍后再试或描述您的需求，我会尽力为您推荐合适的产品。',
        timestamp: new Date().toLocaleTimeString(),
        avatar: '/images/ai-avatar.png'
      };

      this.setData({
        messages: [...newMessages, errorMessage],
        isTyping: false,
        scrollTop: 99999
      });
    }
  },

  // 获取AI响应
  async getAIResponse(userMessage) {
    // 简单规则匹配（生产环境应调用API）
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('疲劳') || lowerMessage.includes('累') || lowerMessage.includes('精力不足')) {
      return '根据您的描述，我为您推荐**活力源精力胶囊**，采用天然草本精华配方，专门解决中年男性精力不足问题。\n\n主要成分：玛卡、人参、枸杞提取物\n主要功效：快速恢复体力，提升工作专注力\n价格：原价¥399，现特价¥299\n\n您想了解更多详情吗？';
    }
    
    if (lowerMessage.includes('关节') || lowerMessage.includes('膝盖') || lowerMessage.includes('疼痛')) {
      return '针对关节问题，我为您推荐**关节康软骨素**，含有高品质软骨素和氨糖配方，能有效修复受损软骨、缓解疼痛。\n\n主要成分：软骨素、氨糖、MSM、姜黄素\n主要功效：修复软骨组织，增加关节灵活性\n价格：原价¥429，现特价¥329\n\n这款产品特别适合40岁以上的男性。';
    }
    
    if (lowerMessage.includes('睡眠') || lowerMessage.includes('失眠') || lowerMessage.includes('睡不着')) {
      return '针对睡眠问题，我为您推荐**安睡梦深睡片**，采用天然助眠配方，帮助快速入睡，提高睡眠质量。\n\n主要成分：褪黑素、缬草、西番莲提取物\n主要功效：快速入睡，延长深度睡眠时间\n价格：原价¥279，现特价¥199\n\n建议睡前30分钟服用。';
    }
    
    if (lowerMessage.includes('价格') || lowerMessage.includes('贵') || lowerMessage.includes('多少钱')) {
      return '我理解价格是重要考虑因素。我们的产品都是高品质原料制成，现在都有优惠价：\n\n• 活力源精力胶囊：原价¥399 → 现价¥299\n• 关节康软骨素：原价¥429 → 现价¥329\n• 安睡梦深睡片：原价¥279 → 现价¥199\n\n健康投资是最值得的，避免一次大病可能节省几万甚至几十万的医疗费。';
    }
    
    if (lowerMessage.includes('效果') || lowerMessage.includes('有用吗') || lowerMessage.includes('管用')) {
      return '我们的产品都是基于科学研究和临床验证的：\n\n✅ 大多数客户在服用1-2周后能感受到明显改善\n✅ 10万+客户好评，效果显著\n✅ 30天无理由退换货保障\n✅ 15年专业经验，值得信赖\n\n建议您坚持服用至少一个月，给身体充分的调整时间。';
    }
    
    if (lowerMessage.includes('买') || lowerMessage.includes('购买') || lowerMessage.includes('下单')) {
      return '太好了！您可以直接点击下方推荐产品的"加入购物车"按钮，然后去购物车结算。\n\n如果您需要帮助选择产品，可以告诉我您的年龄和具体症状，我会为您推荐最合适的产品。';
    }
    
    // 默认回复
    return '感谢您的咨询！为了更好地为您推荐合适的产品，请告诉我：\n1. 您的年龄是多少？\n2. 最近有什么健康方面的困扰？\n3. 有没有特别关注的健康问题？\n\n例如："我今年52岁，最近总感觉疲劳，关节也有点疼"';
  },

  // 检查产品推荐
  checkForProductRecommendations(aiResponse) {
    const products = [];
    
    if (aiResponse.includes('活力源精力胶囊')) {
      products.push({
        id: 1,
        name: '活力源精力胶囊',
        price: 299,
        originalPrice: 399,
        image: '/images/product-energy.png',
        shortDesc: '提升精力，恢复体力'
      });
    }
    
    if (aiResponse.includes('关节康软骨素')) {
      products.push({
        id: 3,
        name: '关节康软骨素',
        price: 329,
        originalPrice: 429,
        image: '/images/product-joint.png',
        shortDesc: '保护关节，缓解疼痛'
      });
    }
    
    if (aiResponse.includes('安睡梦深睡片')) {
      products.push({
        id: 4,
        name: '安睡梦深睡片',
        price: 199,
        originalPrice: 279,
        image: '/images/product-sleep.png',
        shortDesc: '改善睡眠，告别失眠'
      });
    }
    
    if (products.length > 0) {
      this.setData({
        recommendedProducts: products,
        showRecommendations: true
      });
    }
  },

  // 快速回复
  useQuickReply(e) {
    const { reply } = e.currentTarget.dataset;
    this.setData({
      inputValue: reply
    });
    
    // 自动发送
    setTimeout(() => {
      this.sendMessage();
    }, 100);
  },

  // 添加到购物车
  addToCart(e) {
    const { product } = e.currentTarget.dataset;
    
    if (!app.checkLogin()) {
      app.showLoginToast();
      return;
    }
    
    app.addToCart(product);
    
    // 显示成功消息
    const successMessage = {
      id: Date.now(),
      role: 'assistant',
      content: `已为您将【${product.name}】加入购物车！您还需要了解其他产品吗？`,
      timestamp: new Date().toLocaleTimeString(),
      avatar: '/images/ai-avatar.png'
    };
    
    this.setData({
      messages: [...this.data.messages, successMessage],
      scrollTop: 99999
    });
  },

  // 查看产品详情
  viewProductDetail(e) {
    const { product } = e.currentTarget.dataset;
    
    tt.navigateTo({
      url: `/pages/product-detail/index?id=${product.id}`
    });
  },

  // 输入框聚焦
  onInputFocus() {
    this.setData({
      scrollTop: 99999
    });
  },

  // 输入框输入
  onInput(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  // 键盘发送
  onConfirm() {
    this.sendMessage();
  },

  // 保存到历史
  saveToHistory(userMessage, aiMessage) {
    if (!app.globalData.conversationHistory) {
      app.globalData.conversationHistory = [];
    }
    
    app.globalData.conversationHistory.push(
      {
        role: 'user',
        content: userMessage.content,
        timestamp: Date.now()
      },
      {
        role: 'assistant',
        content: aiMessage.content,
        timestamp: Date.now()
      }
    );
    
    // 保存到本地存储
    try {
      tt.setStorageSync('conversationHistory', app.globalData.conversationHistory);
    } catch (error) {
      console.error('保存对话历史失败', error);
    }
  },

  // 检查网络连接
  checkConnection() {
    tt.getNetworkType({
      success: (res) => {
        this.setData({
          isConnected: res.networkType !== 'none'
        });
      }
    });
  },

  // 重新连接
  reconnect() {
    this.checkConnection();
    if (this.data.isConnected) {
      tt.showToast({
        title: '已重新连接',
        icon: 'success'
      });
    }
  },

  // 清空聊天
  clearChat() {
    tt.showModal({
      title: '清空聊天记录',
      content: '确定要清空所有聊天记录吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            messages: []
          });
          
          app.globalData.conversationHistory = [];
          tt.removeStorageSync('conversationHistory');
          
          // 重新初始化
          this.initChat();
        }
      }
    });
  },

  // 分享聊天
  shareChat() {
    const lastMessages = this.data.messages.slice(-3);
    const shareText = lastMessages.map(msg => 
      `${msg.role === 'user' ? '我' : 'AI'}: ${msg.content}`
    ).join('\n\n');
    
    tt.share({
      title: '男性健康AI咨询记录',
      content: shareText,
      imageUrl: '/images/share-logo.png'
    });
  },

  // 页面卸载
  onUnload() {
    // 清理资源
    this.setData({
      isTyping: false
    });
  }
});