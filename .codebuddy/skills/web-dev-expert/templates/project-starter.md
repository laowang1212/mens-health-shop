# 项目启动模板

## 通用React + TypeScript项目

### 创建项目
```bash
# 使用 Vite 创建项目
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

### 推荐依赖安装
```bash
# UI框架
npm install @mui/material @emotion/react @emotion/styled
# 或
npm install @tanstack/react-query @tanstack/react-query-devtools

# 路由
npm install react-router-dom

# 状态管理
npm install zustand
# 或
npm install @reduxjs/toolkit react-redux

# UI工具
npm install lucide-react clsx tailwind-merge

# 表单处理
npm install react-hook-form zod @hookform/resolvers

# 日期处理
npm install dayjs
```

### 配置文件示例

#### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

#### vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

#### tsconfig.json (添加路径别名)
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## Next.js项目

### 创建项目
```bash
npx create-next-app@latest my-nextjs-app --typescript --tailwind --eslint --app
```

### 推荐项目结构
```
app/
├── (auth)/
│   ├── login/
│   │   └── page.tsx
│   └── register/
│       └── page.tsx
├── (dashboard)/
│   ├── layout.tsx
│   └── page.tsx
├── api/
│   └── users/
│       └── route.ts
├── components/
├── lib/
│   ├── db.ts
│   └── utils.ts
└── globals.css
```

## Vue 3 + TypeScript项目

### 创建项目
```bash
npm create vue@latest my-vue-app
cd my-vue-app
npm install
```

### 推荐依赖
```bash
# UI框架
npm install element-plus
# 或
npm install ant-design-vue

# 状态管理
npm install pinia

# 路由
npm install vue-router

# 工具库
npm install @vueuse/core
```

## Express + TypeScript后端项目

### 创建项目
```bash
mkdir my-api
cd my-api
npm init -y
npm install express cors helmet dotenv
npm install -D typescript @types/node @types/express @types/cors ts-node nodemon
npx tsc --init
```

### 推荐依赖
```bash
# 认证
npm install jsonwebtoken bcryptjs

# 数据库
npm install mongoose
# 或
npm install pg

# 验证
npm install zod

# 日志
npm install winston
```

### 项目结构
```
src/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
└── index.ts
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

## 全栈项目 (Next.js + Express)

### 目录结构
```
my-fullstack-app/
├── frontend/          # Next.js前端
├── backend/           # Express后端
├── shared/            # 共享类型定义
└── docker-compose.yml # Docker编排
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
  
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - database
    environment:
      - DATABASE_URL=postgresql://user:password@database:5432/mydb
  
  database:
    image: postgres:15
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=mydb
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 配置文件模板

### .env.example
```bash
# API配置
API_BASE_URL=http://localhost:5000/api
API_TIMEOUT=30000

# 数据库配置
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
REDIS_URL=redis://localhost:6379

# 认证配置
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# 第三方服务
STRIPE_SECRET_KEY=sk_test_xxx
SENDGRID_API_KEY=SG.xxx
```

### .eslintrc.js (React)
```javascript
module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'prettier'
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn'
  }
}
```

### .prettierrc
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2
}
```

### README.md模板
```markdown
# 项目名称

简短的项目描述

## 技术栈

- 前端: React 18, TypeScript, Tailwind CSS
- 后端: Node.js, Express, PostgreSQL
- 部署: Vercel, Railway

## 开始使用

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装

```bash
npm install
```

### 配置

```bash
cp .env.example .env
# 编辑 .env 文件
```

### 运行

```bash
# 开发环境
npm run dev

# 构建
npm run build

# 生产环境
npm run preview
```

## 项目结构

```
├── src/
│   ├── components/  # 可复用组件
│   ├── pages/       # 页面组件
│   └── ...
├── public/          # 静态资源
└── ...
```

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT
```

## 快速命令清单

### 通用命令
```bash
# 搜索并安装包
npm search <package-name>

# 检查过期依赖
npm outdated

# 更新依赖
npm update

# 清理缓存
npm cache clean --force
```

### Git命令
```bash
# 初始化仓库
git init

# 创建.gitignore
git init && curl -s https://www.gitignore.io/api/node,macos,windows >> .gitignore

# 首次提交
git add .
git commit -m "Initial commit"

# 创建远程仓库
gh repo create my-project --public
git remote add origin git@github.com:username/my-project.git
git push -u origin main
```

### Docker命令
```bash
# 构建镜像
docker build -t my-app .

# 运行容器
docker run -p 3000:3000 my-app

# 查看日志
docker logs -f container_id

# 停止容器
docker stop container_id

# 清理
docker system prune -a
```
