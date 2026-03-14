# 飞书销售AI集成指南

## 概述
本文将指导您如何将男性健康生活馆的销售AI功能集成到飞书平台，支持飞书小程序、机器人和工作台应用等多种形式。

## 集成方案选择

### 方案1：飞书小程序（推荐）
将现有Web应用转换为飞书小程序，用户可直接在飞书内使用AI助手。

### 方案2：飞书机器人
通过飞书机器人提供AI咨询服务，用户可与机器人对话获取产品推荐。

### 方案3：飞书工作台应用
在企业工作台中集成销售AI，作为内部销售工具使用。

## 方案1：飞书小程序集成

### 1. 环境准备

#### 1.1 安装开发工具
```bash
# 安装飞书小程序开发工具
npm install -g @larksuite/cli

# 或使用官方IDE：飞书开发者工具
# 下载地址：https://open.feishu.cn/document/client-docs/developer-tools/ide
```

#### 1.2 创建飞书小程序项目
```bash
# 创建小程序项目
lark create sales-ai-app

# 选择小程序模板
# 类型: 小程序
# 框架: React (推荐) 或 Vue
```

### 2. 项目结构适配

#### 2.1 飞书小程序目录结构
```
sales-ai-app/
├── app.js                 # 小程序入口
├── app.json              # 小程序配置
├── app.scss              # 全局样式
├── pages/                # 页面目录
│   └── index/           # 首页
│       ├── index.js
│       ├── index.json
│       └── index.scss
├── components/          # 组件目录
└── utils/              # 工具函数
```

#### 2.2 转换现有组件
由于飞书小程序使用自己的API，需要将React组件转换为小程序组件：

**原SalesAssistant组件转换示例：**
```javascript
// pages/index/index.js - 飞书小程序版本
Page({
  data: {
    isOpen: false,
    messages: [],
    inputValue: '',
    isTyping: false,
    quickReplies: [
      "我今年48岁，最近总感觉疲劳",
      "有关节疼痛的问题",
      "睡眠质量不好，容易醒",
      "推荐一款增强免疫力的产品"
    ]
  },

  // 打开聊天窗口
  openChat() {
    this.setData({ isOpen: true });
    
    // 初始化AI对话
    this.startConversation();
  },

  // 开始对话
  startConversation() {
    const greeting = "您好！欢迎来到男性健康生活馆，我是您的专属健康顾问小健。";
    
    this.setData({
      messages: [{
        role: 'assistant',
        content: greeting,
        timestamp: new Date().toLocaleTimeString()
      }]
    });
  },

  // 发送消息
  sendMessage() {
    const { inputValue } = this.data;
    if (!inputValue.trim()) return;

    // 添加用户消息
    const userMessage = {
      role: 'customer',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString()
    };

    this.setData({
      messages: [...this.data.messages, userMessage],
      inputValue: '',
      isTyping: true
    });

    // 模拟AI响应
    setTimeout(() => {
      const aiResponse = this.processAIResponse(inputValue);
      this.setData({
        messages: [...this.data.messages, aiResponse],
        isTyping: false
      });
    }, 1000);
  },

  // AI响应处理
  processAIResponse(message) {
    // 简化的AI逻辑
    let response = "感谢您的咨询。";
    
    if (message.includes('疲劳') || message.includes('累')) {
      response = "根据您的描述，我为您推荐活力源精力胶囊，专门解决中年男性精力不足问题。";
    } else if (message.includes('关节') || message.includes('膝盖')) {
      response = "针对关节问题，我推荐关节康软骨素，含有软骨素和氨糖，能有效修复软骨、缓解疼痛。";
    } else if (message.includes('价格') || message.includes('贵')) {
      response = "我理解价格考虑。我们的产品都是高品质原料，现在有优惠价，比原价节省¥100。";
    }
    
    return {
      role: 'assistant',
      content: response,
      timestamp: new Date().toLocaleTimeString()
    };
  },

  // 快速回复
  useQuickReply(e) {
    const { reply } = e.currentTarget.dataset;
    this.setData({ inputValue: reply });
  }
});
```

### 3. 飞书小程序配置

#### 3.1 app.json 配置文件
```json
{
  "pages": [
    "pages/index/index",
    "pages/products/index",
    "pages/cart/index"
  ],
  "window": {
    "navigationBarTitleText": "男性健康AI顾问",
    "navigationBarBackgroundColor": "#dc2626",
    "navigationBarTextStyle": "white"
  },
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#dc2626",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "AI咨询",
        "iconPath": "images/chat.png",
        "selectedIconPath": "images/chat-active.png"
      },
      {
        "pagePath": "pages/products/index",
        "text": "产品中心",
        "iconPath": "images/products.png",
        "selectedIconPath": "images/products-active.png"
      },
      {
        "pagePath": "pages/cart/index",
        "text": "购物车",
        "iconPath": "images/cart.png",
        "selectedIconPath": "images/cart-active.png"
      }
    ]
  }
}
```

#### 3.2 页面配置 pages/index/index.json
```json
{
  "usingComponents": {},
  "navigationBarTitleText": "AI健康顾问",
  "enablePullDownRefresh": false
}
```

### 4. 飞书API集成

#### 4.1 用户授权
```javascript
// 获取用户信息
const user = await lark.getUserInfo();

// 获取用户手机号（需要企业授权）
const mobile = await lark.getPhoneNumber();
```

#### 4.2 支付集成
```javascript
// 调用飞书支付
const paymentResult = await lark.payment({
  orderId: '订单ID',
  amount: 29900, // 单位：分
  description: '活力源精力胶囊'
});
```

#### 4.3 消息通知
```javascript
// 发送消息通知
await lark.sendMessage({
  userId: '用户ID',
  msgType: 'text',
  content: '您的订单已发货'
});
```

## 方案2：飞书机器人集成

### 1. 创建飞书机器人

#### 1.1 在飞书开放平台创建应用
1. 访问 [飞书开放平台](https://open.feishu.cn/)
2. 创建企业自建应用
3. 启用机器人功能
4. 获取App ID和App Secret

#### 1.2 机器人配置
```javascript
// server.js - 机器人服务器
const express = require('express');
const axios = require('axios');
const { salesAI } = require('./salesAI');

const app = express();
app.use(express.json());

// 飞书机器人配置
const FEISHU_APP_ID = 'your_app_id';
const FEISHU_APP_SECRET = 'your_app_secret';
let ACCESS_TOKEN = '';

// 获取访问令牌
async function getAccessToken() {
  const response = await axios.post('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
    app_id: FEISHU_APP_ID,
    app_secret: FEISHU_APP_SECRET
  });
  return response.data.tenant_access_token;
}

// 处理机器人消息
app.post('/webhook', async (req, res) => {
  const { event } = req.body;
  
  if (event.type === 'message') {
    const userMessage = event.message.content;
    const userId = event.sender.sender_id.user_id;
    
    // 使用销售AI处理消息
    const aiResponse = salesAI.processCustomerMessage(userMessage);
    
    // 回复用户
    await replyToUser(userId, aiResponse);
  }
  
  res.json({ code: 0 });
});

// 回复用户消息
async function replyToUser(userId, message) {
  if (!ACCESS_TOKEN) {
    ACCESS_TOKEN = await getAccessToken();
  }
  
  await axios.post('https://open.feishu.cn/open-apis/im/v1/messages', {
    receive_id: userId,
    msg_type: 'text',
    content: JSON.stringify({ text: message })
  }, {
    headers: {
      'Authorization': `Bearer ${ACCESS_TOKEN}`
    }
  });
}

app.listen(3000, () => {
  console.log('飞书机器人服务器运行在端口 3000');
});
```

### 2. 机器人交互卡片

#### 2.1 创建交互式卡片
```json
{
  "config": {
    "wide_screen_mode": true
  },
  "header": {
    "title": {
      "tag": "plain_text",
      "content": "男性健康AI顾问"
    },
    "template": "red"
  },
  "elements": [
    {
      "tag": "div",
      "text": {
        "tag": "plain_text",
        "content": "请描述您的健康困扰："
      }
    },
    {
      "tag": "input",
      "label": {
        "tag": "plain_text",
        "content": "症状描述"
      },
      "placeholder": {
        "tag": "plain_text",
        "content": "例如：最近总感觉疲劳，精力不足"
      },
      "name": "symptoms"
    },
    {
      "tag": "select",
      "label": {
        "tag": "plain_text",
        "content": "年龄范围"
      },
      "options": [
        {"value": "40-50", "text": "40-50岁"},
        {"value": "50-60", "text": "50-60岁"},
        {"value": "60+", "text": "60岁以上"}
      ],
      "name": "age_range"
    },
    {
      "tag": "button",
      "text": {
        "tag": "plain_text",
        "content": "获取产品推荐"
      },
      "type": "primary",
      "value": "get_recommendation"
    }
  ]
}
```

## 方案3：飞书工作台应用

### 1. 工作台应用配置

#### 1.1 应用清单文件
```json
{
  "app_id": "cli_xxxxxxxx",
  "app_name": "男性健康销售AI",
  "description": "智能销售助手，帮助企业提升销售效率",
  "icon_url": "https://your-domain.com/icon.png",
  "app_version": "1.0.0",
  "scopes": [
    {
      "scope": "contact:user.base:readonly",
      "description": "读取用户基本信息"
    },
    {
      "scope": "im:message",
      "description": "发送和接收消息"
    }
  ],
  "homepage_url": "https://your-domain.com/feishu-app",
  "pc_homepage_url": "https://your-domain.com/feishu-app/pc",
  "i18n": {
    "zh_cn": {
      "app_name": "男性健康销售AI",
      "description": "智能销售助手，帮助企业提升销售效率"
    }
  }
}
```

### 2. 工作台页面集成

#### 2.1 嵌入Web应用
```html
<!-- 飞书工作台iframe集成 -->
<iframe 
  src="https://your-domain.com/sales-ai" 
  width="100%" 
  height="800px"
  frameborder="0"
  allow="clipboard-read; clipboard-write">
</iframe>
```

#### 2.2 飞书API调用
```javascript
// 在工作台中调用飞书API
class FeishuSalesAI {
  constructor() {
    this.initFeishuSDK();
  }

  async initFeishuSDK() {
    // 初始化飞书SDK
    if (window.h5sdk) {
      await window.h5sdk.ready();
      this.sdk = window.h5sdk;
    }
  }

  // 获取当前用户信息
  async getCurrentUser() {
    if (this.sdk) {
      return await this.sdk.getUserInfo();
    }
    return null;
  }

  // 分享产品到聊天
  async shareProduct(product) {
    if (this.sdk) {
      await this.sdk.share({
        type: 'text',
        content: `推荐产品：${product.name}\n${product.shortDesc}\n价格：¥${product.price}`
      });
    }
  }

  // 创建待办事项
  async createFollowUpTask(customerInfo, product) {
    if (this.sdk) {
      await this.sdk.createTask({
        title: `跟进客户：${customerInfo.name} - ${product.name}`,
        description: `客户咨询了${product.name}，需要跟进销售`,
        due_time: Date.now() + 24 * 60 * 60 * 1000 // 24小时后
      });
    }
  }
}
```

## 数据同步方案

### 1. 用户数据同步
```javascript
// 同步飞书用户到销售系统
async function syncFeishuUsers() {
  const feishuUsers = await getFeishuUsers();
  const salesUsers = await getSalesSystemUsers();
  
  for (const user of feishuUsers) {
    if (!salesUsers.find(u => u.feishu_id === user.user_id)) {
      await createSalesUser({
        feishu_id: user.user_id,
        name: user.name,
        mobile: user.mobile,
        department: user.department
      });
    }
  }
}
```

### 2. 订单数据同步
```javascript
// 同步订单到飞书
async function syncOrderToFeishu(order) {
  const feishuUser = await getFeishuUserBySalesId(order.user_id);
  
  if (feishuUser) {
    await sendFeishuMessage(feishuUser.user_id, {
      msg_type: 'interactive',
      card: createOrderCard(order)
    });
  }
}
```

## 部署指南

### 1. 服务器部署
```bash
# 1. 准备服务器环境
# 推荐使用云服务器（阿里云、腾讯云、AWS）

# 2. 安装Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. 部署应用
git clone https://github.com/your-repo/sales-ai-feishu.git
cd sales-ai-feishu
npm install
npm run build

# 4. 使用PM2管理进程
npm install -g pm2
pm2 start server.js --name sales-ai-feishu
pm2 save
pm2 startup
```

### 2. 飞书应用发布流程
1. **开发测试**
   - 在飞书开发者工具中测试
   - 使用沙箱环境验证

2. **提交审核**
   - 完善应用信息
   - 提交功能说明
   - 提供测试账号

3. **发布上线**
   - 审核通过后发布
   - 配置应用权限
   - 通知用户使用

## 最佳实践

### 1. 性能优化
- 使用CDN加速静态资源
- 实现数据缓存机制
- 优化图片和资源大小
- 使用懒加载技术

### 2. 安全性
- 使用HTTPS加密传输
- 验证飞书签名
- 限制API调用频率
- 定期更新访问令牌

### 3. 用户体验
- 保持飞书设计规范
- 提供清晰的引导
- 优化加载速度
- 支持离线功能

### 4. 监控和维护
- 监控API调用成功率
- 收集用户反馈
- 定期更新AI知识库
- 备份重要数据

## 常见问题

### Q1: 如何获取飞书API权限？
A: 需要在飞书开放平台申请相应的权限，根据应用类型选择用户授权或企业授权。

### Q2: 小程序和机器人有什么区别？
A: 小程序提供完整的产品购买流程，机器人更适合轻量级的咨询和通知。

### Q3: 如何测试飞书集成？
A: 可以使用飞书沙箱环境进行测试，或创建测试企业进行真实环境测试。

### Q4: 数据存储在哪里？
A: 推荐使用云数据库（如MongoDB、MySQL）存储用户数据和对话记录。

### Q5: 如何保证AI推荐的准确性？
A: 定期更新产品知识库，根据用户反馈优化推荐算法。

## 技术支持

- 飞书开放平台文档：https://open.feishu.cn/document
- 飞书开发者社区：https://open.feishu.cn/community
- 技术支持邮箱：feishu-support@menshealth.com
- 紧急联系电话：400-888-8888

## 版本记录

- v1.0.0 (2026-03-14): 初始版本，支持基础销售AI功能
- v1.1.0 (计划): 增加多轮对话和个性化推荐
- v1.2.0 (计划): 集成支付和订单系统

---
**最后更新**: 2026年3月14日  
**状态**: ✅ 已完成配置指南  
**下一步**: 开始飞书应用开发或机器人部署