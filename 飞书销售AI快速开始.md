# 飞书销售AI快速开始指南

## 🚀 5分钟快速开始

### 第一步：选择集成方案
根据您的需求选择最合适的方案：

| 方案 | 适合场景 | 开发难度 | 功能完整性 |
|------|----------|----------|------------|
| **方案1：飞书小程序** | 完整电商功能，用户直接购买 | 中等 | ⭐⭐⭐⭐⭐ |
| **方案2：飞书机器人** | 轻量咨询，消息通知 | 简单 | ⭐⭐⭐ |
| **方案3：工作台应用** | 企业内部销售工具 | 中等 | ⭐⭐⭐⭐ |

### 第二步：环境准备

#### 2.1 注册飞书开发者
1. 访问 [飞书开放平台](https://open.feishu.cn/)
2. 注册开发者账号
3. 创建企业（测试用途可创建测试企业）

#### 2.2 安装开发工具
```bash
# 方法1：使用飞书开发者工具（推荐）
# 下载地址：https://open.feishu.cn/document/client-docs/developer-tools/ide

# 方法2：使用命令行工具
npm install -g @larksuite/cli
```

### 第三步：快速体验（方案1：小程序）

#### 3.1 下载示例代码
```bash
# 使用我们提供的示例代码
# 已包含在项目目录: feishu-mini-app/
```

#### 3.2 配置项目
1. 打开 `feishu-mini-app/` 目录
2. 修改配置文件：
   - `app.json` - 应用配置
   - `config/env.js` - 环境变量

#### 3.3 本地运行
```bash
cd feishu-mini-app
npm install
npm run dev
```

#### 3.4 在飞书开发者工具中预览
1. 打开飞书开发者工具
2. 导入项目目录
3. 点击"预览"按钮

### 第四步：配置到飞书平台

#### 4.1 创建飞书应用
1. 登录飞书开放平台
2. 点击"创建应用"
3. 选择"小程序"
4. 填写应用信息

#### 4.2 配置应用权限
在应用管理后台配置：
- **用户信息权限**：获取用户基本信息
- **消息权限**：发送和接收消息
- **支付权限**（如需要）：小程序支付

#### 4.3 上传代码
```bash
# 使用部署脚本
chmod +x deploy.sh
./deploy.sh development

# 或手动上传
# 1. 在飞书开放平台点击"版本管理"
# 2. 上传打包后的代码
```

### 第五步：测试和发布

#### 5.1 内部测试
1. 添加测试人员
2. 测试核心功能：
   - AI对话咨询
   - 产品推荐
   - 购物车功能
   - 支付流程

#### 5.2 提交审核
1. 完善应用信息
2. 提交审核材料
3. 等待审核结果

#### 5.3 发布上线
1. 审核通过后发布
2. 通知用户使用
3. 监控运行状态

## 📱 方案1：飞书小程序详细步骤

### 1. 项目结构
```
feishu-mini-app/
├── app.js                 # 小程序入口
├── app.json              # 全局配置
├── app.scss              # 全局样式
├── pages/                # 页面目录
│   ├── index/           # 首页
│   ├── ai-chat/         # AI聊天页面 ★
│   ├── products/        # 产品页面
│   └── cart/            # 购物车页面
├── components/          # 组件目录
├── utils/              # 工具函数
├── images/             # 图片资源
└── config/             # 配置文件
```

### 2. 核心页面配置

#### 2.1 AI聊天页面 (pages/ai-chat/)
- `index.js` - 页面逻辑
- `index.json` - 页面配置
- `index.scss` - 页面样式

#### 2.2 主要功能
```javascript
// 主要功能点
1. 智能对话系统
2. 产品推荐引擎
3. 快速回复按钮
4. 一键加入购物车
5. 对话历史保存
```

### 3. API接口配置

#### 3.1 本地开发环境
```javascript
// config/env.js
module.exports = {
  env: 'development',
  apiBaseUrl: 'http://localhost:3000',
  debug: true
};
```

#### 3.2 生产环境
```javascript
// config/env.js
module.exports = {
  env: 'production',
  apiBaseUrl: 'https://api.menshealth.com',
  debug: false
};
```

### 4. 飞书API集成

#### 4.1 用户授权
```javascript
// 获取用户信息
const userInfo = await tt.getUserInfo();

// 获取用户手机号
const mobile = await tt.getPhoneNumber();
```

#### 4.2 支付功能
```javascript
// 调用飞书支付
const result = await tt.payment({
  orderId: 'ORDER_123',
  amount: 29900, // 单位：分
  description: '活力源精力胶囊'
});
```

## 🤖 方案2：飞书机器人快速配置

### 1. 创建机器人
```bash
# 1. 创建机器人服务器
mkdir feishu-bot && cd feishu-bot
npm init -y
npm install express axios

# 2. 创建 server.js
# 参考：feishu-mini-app/server-example.js
```

### 2. 机器人配置示例
```javascript
// 简化的机器人服务器
const express = require('express');
const app = express();

app.post('/webhook', (req, res) => {
  const userMessage = req.body.event.message.content;
  
  // 简化的AI回复逻辑
  let response = "感谢咨询！我是健康顾问小健。";
  if (userMessage.includes('疲劳')) {
    response = "推荐活力源精力胶囊，专门解决精力不足问题。";
  }
  
  res.json({ message: response });
});

app.listen(3000);
```

### 3. 配置Webhook
1. 在飞书开放平台配置机器人
2. 设置请求URL：`https://your-domain.com/webhook`
3. 验证签名
4. 启用机器人

## 🏢 方案3：工作台应用

### 1. 创建配置清单
```json
{
  "app_id": "cli_xxxxxxxx",
  "app_name": "销售AI工作台",
  "homepage_url": "https://your-domain.com/feishu-app",
  "scopes": ["contact:user.base:readonly"]
}
```

### 2. 嵌入Web应用
```html
<iframe src="https://your-domain.com/sales-ai" 
        width="100%" 
        height="800px">
</iframe>
```

## 🔧 常见问题解决

### Q1: 飞书开发者工具无法启动
**解决方案**:
1. 检查操作系统兼容性
2. 重新安装开发者工具
3. 使用命令行工具替代

### Q2: API调用失败
**解决方案**:
1. 检查网络连接
2. 验证API权限配置
3. 查看飞书开放平台错误日志

### Q3: 用户授权被拒绝
**解决方案**:
1. 检查权限配置
2. 确保应用已发布
3. 用户需要同意授权

### Q4: 支付功能异常
**解决方案**:
1. 检查商户配置
2. 验证支付权限
3. 测试环境使用沙箱支付

### Q5: 性能问题
**解决方案**:
1. 优化图片资源
2. 使用数据缓存
3. 减少API调用次数

## 🛠 开发工具推荐

### 1. 调试工具
- **飞书开发者工具**: 官方IDE，功能完整
- **Chrome DevTools**: 网页调试
- **Postman**: API测试

### 2. 代码管理
- **Git**: 版本控制
- **VS Code**: 代码编辑器
- **ESLint**: 代码规范

### 3. 部署工具
- **PM2**: Node.js进程管理
- **Docker**: 容器化部署
- **Nginx**: 反向代理

## 📚 学习资源

### 官方文档
- [飞书开放平台文档](https://open.feishu.cn/document)
- [小程序开发指南](https://open.feishu.cn/document/client-docs/guide)
- [API参考](https://open.feishu.cn/document/server-docs)

### 社区资源
- [飞书开发者社区](https://open.feishu.cn/community)
- [GitHub示例项目](https://github.com/larksuite)
- [技术博客](https://bytedance.feishu.cn/docs/doccn)

### 在线课程
- 飞书官方培训课程
- 小程序开发入门
- 企业应用开发实战

## 🚨 紧急支持

### 技术支持
- **邮箱**: tech@menshealth.com
- **电话**: 400-888-8888
- **在线客服**: 飞书工作台

### 问题反馈
1. 描述问题现象
2. 提供错误截图
3. 说明操作步骤
4. 附上环境信息

### 紧急处理
1. 重启应用服务
2. 回滚到稳定版本
3. 启用备用方案
4. 联系技术支持

## 🎯 最佳实践

### 1. 开发阶段
- 使用测试环境
- 定期备份代码
- 编写单元测试
- 代码审查

### 2. 测试阶段
- 功能完整性测试
- 性能压力测试
- 安全漏洞扫描
- 用户体验测试

### 3. 发布阶段
- 灰度发布
- 监控系统状态
- 收集用户反馈
- 快速迭代优化

### 4. 运维阶段
- 定期更新维护
- 数据备份恢复
- 安全监控
- 性能优化

## 📊 成功指标

### 技术指标
- 应用稳定性 > 99.9%
- API响应时间 < 500ms
- 错误率 < 0.1%
- 用户满意度 > 90%

### 业务指标
- 日活跃用户数
- 咨询转化率
- 订单完成率
- 用户留存率

## 🎉 恭喜！您已准备就绪

现在您可以：
1. ✅ 选择适合的集成方案
2. ✅ 配置开发环境
3. ✅ 运行示例代码
4. ✅ 部署到飞书平台
5. ✅ 开始测试和优化

**下一步建议**:
1. 先尝试方案2（机器人）快速验证
2. 再实施方案1（小程序）完整功能
3. 最后考虑方案3（工作台）企业集成

如有任何问题，随时联系我们的技术支持团队！

---
**文档版本**: v1.0.0  
**最后更新**: 2026年3月14日  
**状态**: ✅ 就绪  
**下一步**: 开始飞书应用开发 🚀