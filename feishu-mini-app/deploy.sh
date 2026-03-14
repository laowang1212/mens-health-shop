#!/bin/bash

# 飞书小程序部署脚本
# 使用方法: ./deploy.sh [环境]

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 环境配置
ENV=${1:-"development"}
APP_NAME="男性健康销售AI"
VERSION="1.0.0"

echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}开始部署飞书小程序: ${APP_NAME}${NC}"
echo -e "${BLUE}环境: ${ENV}${NC}"
echo -e "${BLUE}版本: ${VERSION}${NC}"
echo -e "${BLUE}========================================${NC}"

# 检查依赖
check_dependencies() {
    echo -e "${YELLOW}检查依赖...${NC}"
    
    if ! command -v node &> /dev/null; then
        echo -e "${RED}错误: Node.js 未安装${NC}"
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}错误: npm 未安装${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✓ Node.js 版本: $(node --version)${NC}"
    echo -e "${GREEN}✓ npm 版本: $(npm --version)${NC}"
}

# 安装依赖
install_dependencies() {
    echo -e "${YELLOW}安装依赖...${NC}"
    
    if [ -f "package.json" ]; then
        npm install
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓ 依赖安装成功${NC}"
        else
            echo -e "${RED}✗ 依赖安装失败${NC}"
            exit 1
        fi
    else
        echo -e "${YELLOW}未找到 package.json，跳过依赖安装${NC}"
    fi
}

# 构建项目
build_project() {
    echo -e "${YELLOW}构建项目...${NC}"
    
    if [ -f "package.json" ] && grep -q "\"build\"" package.json; then
        npm run build
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓ 项目构建成功${NC}"
        else
            echo -e "${RED}✗ 项目构建失败${NC}"
            exit 1
        fi
    else
        echo -e "${YELLOW}未找到构建脚本，跳过构建${NC}"
    fi
}

# 检查代码质量
check_code_quality() {
    echo -e "${YELLOW}检查代码质量...${NC}"
    
    # 检查必要的配置文件
    required_files=("app.json" "app.js" "pages/ai-chat/index.js")
    
    for file in "${required_files[@]}"; do
        if [ ! -f "$file" ]; then
            echo -e "${RED}✗ 缺少必要文件: $file${NC}"
            exit 1
        fi
    done
    
    echo -e "${GREEN}✓ 代码质量检查通过${NC}"
}

# 配置环境变量
setup_environment() {
    echo -e "${YELLOW}配置环境变量...${NC}"
    
    case $ENV in
        "development")
            API_BASE="https://dev-api.menshealth.com"
            DEBUG="true"
            ;;
        "staging")
            API_BASE="https://staging-api.menshealth.com"
            DEBUG="false"
            ;;
        "production")
            API_BASE="https://api.menshealth.com"
            DEBUG="false"
            ;;
        *)
            API_BASE="https://dev-api.menshealth.com"
            DEBUG="true"
            ;;
    esac
    
    # 创建环境配置文件
    cat > config/env.js << EOF
// 环境配置文件 - 自动生成
module.exports = {
  env: '${ENV}',
  apiBaseUrl: '${API_BASE}',
  appName: '${APP_NAME}',
  version: '${VERSION}',
  debug: ${DEBUG},
  
  // 飞书配置
  feishu: {
    appId: process.env.FEISHU_APP_ID || 'your_app_id',
    appSecret: process.env.FEISHU_APP_SECRET || 'your_app_secret'
  },
  
  // 产品配置
  products: {
    pageSize: 10,
    cacheTime: 300000 // 5分钟
  },
  
  // AI配置
  ai: {
    maxHistoryLength: 20,
    responseDelay: 1000
  }
};
EOF
    
    echo -e "${GREEN}✓ 环境变量配置完成${NC}"
    echo -e "${BLUE}环境: ${ENV}${NC}"
    echo -e "${BLUE}API地址: ${API_BASE}${NC}"
}

# 准备部署包
prepare_deployment_package() {
    echo -e "${YELLOW}准备部署包...${NC}"
    
    # 创建部署目录
    DEPLOY_DIR="deploy/${ENV}"
    mkdir -p $DEPLOY_DIR
    
    # 复制必要文件
    copy_files=(
        "app.json"
        "app.js"
        "app.scss"
        "pages/"
        "components/"
        "utils/"
        "images/"
        "config/"
    )
    
    for item in "${copy_files[@]}"; do
        if [ -e "$item" ]; then
            cp -r "$item" "$DEPLOY_DIR/"
            echo -e "  ✓ 复制: $item"
        fi
    done
    
    # 生成版本信息
    echo "{\"version\": \"${VERSION}\", \"env\": \"${ENV}\", \"buildTime\": \"$(date)\"}" > "$DEPLOY_DIR/version.json"
    
    # 压缩部署包
    cd $DEPLOY_DIR
    zip -r "../sales-ai-feishu-${ENV}.zip" ./*
    cd ../../
    
    echo -e "${GREEN}✓ 部署包准备完成${NC}"
    echo -e "${BLUE}部署包位置: deploy/sales-ai-feishu-${ENV}.zip${NC}"
}

# 飞书平台部署
deploy_to_feishu() {
    echo -e "${YELLOW}部署到飞书平台...${NC}"
    
    if [ -z "$FEISHU_APP_ID" ] || [ -z "$FEISHU_APP_SECRET" ]; then
        echo -e "${YELLOW}未设置飞书凭证，跳过自动部署${NC}"
        echo -e "${BLUE}请手动上传部署包到飞书开放平台${NC}"
        return 0
    fi
    
    # 使用飞书CLI工具上传
    if command -v lark &> /dev/null; then
        echo -e "${BLUE}使用飞书CLI上传...${NC}"
        
        # 获取访问令牌
        ACCESS_TOKEN=$(curl -s -X POST \
          -H "Content-Type: application/json" \
          -d "{\"app_id\":\"$FEISHU_APP_ID\",\"app_secret\":\"$FEISHU_APP_SECRET\"}" \
          https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal | \
          grep -o '"tenant_access_token":"[^"]*"' | \
          cut -d'"' -f4)
        
        if [ -z "$ACCESS_TOKEN" ]; then
            echo -e "${RED}✗ 获取飞书访问令牌失败${NC}"
            return 1
        fi
        
        # 上传小程序包
        UPLOAD_RESULT=$(curl -s -X POST \
          -H "Authorization: Bearer $ACCESS_TOKEN" \
          -H "Content-Type: multipart/form-data" \
          -F "file=@deploy/sales-ai-feishu-${ENV}.zip" \
          https://open.feishu.cn/open-apis/im/v1/app_package)
        
        if echo "$UPLOAD_RESULT" | grep -q '"code":0'; then
            echo -e "${GREEN}✓ 小程序包上传成功${NC}"
        else
            echo -e "${RED}✗ 小程序包上传失败${NC}"
            echo -e "${YELLOW}响应: $UPLOAD_RESULT${NC}"
            return 1
        fi
    else
        echo -e "${YELLOW}未安装飞书CLI，跳过自动部署${NC}"
        echo -e "${BLUE}请手动上传部署包到飞书开放平台${NC}"
    fi
}

# 生成部署报告
generate_deployment_report() {
    echo -e "${YELLOW}生成部署报告...${NC}"
    
    REPORT_FILE="deploy/deployment-report-${ENV}-$(date +%Y%m%d-%H%M%S).md"
    
    cat > $REPORT_FILE << EOF
# 飞书小程序部署报告

## 部署信息
- **应用名称**: ${APP_NAME}
- **环境**: ${ENV}
- **版本**: ${VERSION}
- **部署时间**: $(date)
- **部署人员**: $(whoami)

## 文件清单
\`\`\`
$(find deploy/${ENV} -type f | sort)
\`\`\`

## 配置信息
- **API地址**: $(grep apiBaseUrl config/env.js | cut -d"'" -f2)
- **调试模式**: $(grep debug config/env.js | cut -d" " -f4 | sed 's/,//')

## 检查清单
- [x] 依赖安装完成
- [x] 代码质量检查通过
- [x] 环境变量配置完成
- [x] 部署包准备完成
- [ ] 飞书平台上传完成
- [ ] 功能测试通过
- [ ] 性能测试通过

## 下一步操作
1. 登录飞书开放平台
2. 上传部署包: deploy/sales-ai-feishu-${ENV}.zip
3. 提交审核
4. 发布上线

## 联系方式
- 技术支持: tech@menshealth.com
- 紧急联系电话: 400-888-8888

---
*报告自动生成*
EOF
    
    echo -e "${GREEN}✓ 部署报告生成完成${NC}"
    echo -e "${BLUE}报告位置: $REPORT_FILE${NC}"
}

# 主部署流程
main() {
    echo -e "${BLUE}开始部署流程...${NC}"
    
    # 1. 检查依赖
    check_dependencies
    
    # 2. 安装依赖
    install_dependencies
    
    # 3. 构建项目
    build_project
    
    # 4. 检查代码质量
    check_code_quality
    
    # 5. 配置环境变量
    setup_environment
    
    # 6. 准备部署包
    prepare_deployment_package
    
    # 7. 部署到飞书平台
    deploy_to_feishu
    
    # 8. 生成部署报告
    generate_deployment_report
    
    echo -e "${BLUE}========================================${NC}"
    echo -e "${GREEN}部署流程完成！${NC}"
    echo -e "${BLUE}========================================${NC}"
    echo -e ""
    echo -e "${YELLOW}下一步操作:${NC}"
    echo -e "1. 检查部署报告: deploy/deployment-report-*.md"
    echo -e "2. 上传部署包到飞书开放平台"
    echo -e "3. 提交审核并发布"
    echo -e "4. 测试线上功能"
    echo -e ""
    echo -e "${BLUE}部署包位置:${NC}"
    echo -e "  deploy/sales-ai-feishu-${ENV}.zip"
    echo -e ""
    echo -e "${GREEN}祝您部署顺利！🎉${NC}"
}

# 执行主函数
main "$@"