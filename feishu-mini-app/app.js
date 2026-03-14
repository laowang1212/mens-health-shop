// app.js - 飞书小程序入口文件
App({
  // 小程序初始化完成时触发
  onLaunch(options) {
    console.log('小程序初始化完成', options);
    
    // 获取飞书用户信息
    this.getUserInfo();
    
    // 初始化全局数据
    this.initGlobalData();
  },

  // 小程序显示时触发
  onShow(options) {
    console.log('小程序显示', options);
  },

  // 小程序隐藏时触发
  onHide() {
    console.log('小程序隐藏');
  },

  // 小程序错误时触发
  onError(error) {
    console.error('小程序错误', error);
  },

  // 获取用户信息
  async getUserInfo() {
    try {
      // 飞书API获取用户信息
      const userInfo = await tt.getUserInfo();
      this.globalData.userInfo = userInfo;
      console.log('用户信息获取成功', userInfo);
    } catch (error) {
      console.error('获取用户信息失败', error);
    }
  },

  // 初始化全局数据
  initGlobalData() {
    this.globalData = {
      // 用户信息
      userInfo: null,
      
      // 购物车数据
      cartItems: [],
      
      // AI对话历史
      conversationHistory: [],
      
      // 产品数据缓存
      productsCache: null,
      
      // 系统配置
      config: {
        apiBaseUrl: 'https://api.menshealth.com',
        appVersion: '1.0.0',
        themeColor: '#dc2626'
      }
    };
  },

  // 添加到购物车
  addToCart(product, quantity = 1) {
    const { cartItems } = this.globalData;
    const existingItem = cartItems.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cartItems.push({
        product,
        quantity
      });
    }
    
    // 保存到本地存储
    this.saveCartToStorage();
    
    // 显示添加成功提示
    tt.showToast({
      title: '已添加到购物车',
      icon: 'success',
      duration: 2000
    });
    
    return cartItems;
  },

  // 从购物车移除
  removeFromCart(productId) {
    this.globalData.cartItems = this.globalData.cartItems.filter(
      item => item.product.id !== productId
    );
    
    this.saveCartToStorage();
  },

  // 更新购物车商品数量
  updateCartQuantity(productId, quantity) {
    const item = this.globalData.cartItems.find(item => item.product.id === productId);
    if (item) {
      item.quantity = quantity;
      this.saveCartToStorage();
    }
  },

  // 保存购物车到本地存储
  saveCartToStorage() {
    try {
      tt.setStorageSync('cartItems', this.globalData.cartItems);
    } catch (error) {
      console.error('保存购物车失败', error);
    }
  },

  // 从本地存储加载购物车
  loadCartFromStorage() {
    try {
      const cartItems = tt.getStorageSync('cartItems');
      if (cartItems) {
        this.globalData.cartItems = cartItems;
      }
    } catch (error) {
      console.error('加载购物车失败', error);
    }
  },

  // 获取购物车商品总数
  getCartTotalCount() {
    return this.globalData.cartItems.reduce(
      (total, item) => total + item.quantity, 
      0
    );
  },

  // 获取购物车总金额
  getCartTotalAmount() {
    return this.globalData.cartItems.reduce(
      (total, item) => total + (item.product.price * item.quantity), 
      0
    );
  },

  // 清空购物车
  clearCart() {
    this.globalData.cartItems = [];
    tt.removeStorageSync('cartItems');
  },

  // 获取产品数据
  async getProducts() {
    if (this.globalData.productsCache) {
      return this.globalData.productsCache;
    }

    try {
      // 从API获取产品数据
      const response = await tt.request({
        url: `${this.globalData.config.apiBaseUrl}/products`,
        method: 'GET',
        dataType: 'json'
      });

      if (response.statusCode === 200) {
        this.globalData.productsCache = response.data;
        return response.data;
      }
    } catch (error) {
      console.error('获取产品数据失败', error);
      
      // 返回模拟数据作为回退
      return this.getMockProducts();
    }
  },

  // 模拟产品数据（回退方案）
  getMockProducts() {
    return [
      {
        id: 1,
        name: "活力源精力胶囊",
        shortDesc: "提升精力，恢复体力",
        description: "专为中年男性研发的精力提升产品",
        price: 299,
        originalPrice: 399,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w-400&h=400",
        category: "精力提升",
        stock: 100
      },
      {
        id: 2,
        name: "免疫盾增强胶囊",
        shortDesc: "增强免疫力，预防疾病",
        description: "科学配方，全面激活免疫系统",
        price: 359,
        originalPrice: 459,
        image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=400",
        category: "免疫力",
        stock: 85
      },
      {
        id: 3,
        name: "关节康软骨素",
        shortDesc: "保护关节，缓解疼痛",
        description: "专为40岁以上男性关节健康研发",
        price: 329,
        originalPrice: 429,
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400",
        category: "关节健康",
        stock: 120
      }
    ];
  },

  // AI对话处理
  async processAIConversation(userMessage) {
    try {
      // 调用AI API
      const response = await tt.request({
        url: `${this.globalData.config.apiBaseUrl}/ai/chat`,
        method: 'POST',
        data: {
          message: userMessage,
          userId: this.globalData.userInfo?.userId,
          history: this.globalData.conversationHistory.slice(-5) // 最近5条历史
        },
        dataType: 'json'
      });

      if (response.statusCode === 200) {
        const aiResponse = response.data;
        
        // 保存对话历史
        this.globalData.conversationHistory.push(
          { role: 'user', content: userMessage, timestamp: Date.now() },
          { role: 'assistant', content: aiResponse, timestamp: Date.now() }
        );
        
        // 限制历史记录长度
        if (this.globalData.conversationHistory.length > 20) {
          this.globalData.conversationHistory = this.globalData.conversationHistory.slice(-20);
        }
        
        return aiResponse;
      }
    } catch (error) {
      console.error('AI对话处理失败', error);
      
      // 返回默认回复
      return "感谢您的咨询！我是您的健康顾问小健。请告诉我您的年龄和主要健康困扰，我将为您推荐合适的产品。";
    }
  },

  // 获取推荐产品
  async getRecommendedProducts(symptoms, age) {
    try {
      const response = await tt.request({
        url: `${this.globalData.config.apiBaseUrl}/ai/recommend`,
        method: 'POST',
        data: {
          symptoms: symptoms,
          age: age,
          userId: this.globalData.userInfo?.userId
        },
        dataType: 'json'
      });

      if (response.statusCode === 200) {
        return response.data;
      }
    } catch (error) {
      console.error('获取推荐产品失败', error);
      return [];
    }
  },

  // 创建订单
  async createOrder(orderData) {
    try {
      const response = await tt.request({
        url: `${this.globalData.config.apiBaseUrl}/orders`,
        method: 'POST',
        data: {
          ...orderData,
          userId: this.globalData.userInfo?.userId,
          userName: this.globalData.userInfo?.name,
          userMobile: this.globalData.userInfo?.mobile
        },
        dataType: 'json'
      });

      if (response.statusCode === 200) {
        // 清空购物车
        this.clearCart();
        
        return {
          success: true,
          orderId: response.data.orderId,
          totalAmount: response.data.totalAmount
        };
      }
    } catch (error) {
      console.error('创建订单失败', error);
      return {
        success: false,
        message: '创建订单失败，请稍后重试'
      };
    }
  },

  // 检查登录状态
  checkLogin() {
    return !!this.globalData.userInfo;
  },

  // 显示登录提示
  showLoginToast() {
    tt.showModal({
      title: '需要登录',
      content: '请先登录以继续操作',
      confirmText: '去登录',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          // 跳转到登录页面
          tt.navigateTo({
            url: '/pages/login/index'
          });
        }
      }
    });
  }
});