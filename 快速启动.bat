@echo off
chcp 65001 >nul
cls
echo.
echo ========================================
echo    男性健康生活馆 - 快速启动脚本
echo ========================================
echo.

echo 正在检查 Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ❌ 错误：未检测到 Node.js
    echo.
    echo 请按以下步骤操作：
    echo 1. 访问 https://nodejs.org/zh-cn/download/
    echo 2. 下载并安装 Node.js（推荐 LTS 版本）
    echo 3. 重新打开命令行窗口
    echo 4. 再次运行此脚本
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js 已安装：%NODE_VERSION%
echo.

echo 正在检查 npm...
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm 版本：%NPM_VERSION%
echo.

if not exist "node_modules" (
    echo 正在安装项目依赖...
    echo 这可能需要几分钟时间，请耐心等待...
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo ❌ 依赖安装失败
        echo.
        pause
        exit /b 1
    )
    echo.
    echo ✅ 依赖安装完成
    echo.
)

echo 正在启动开发服务器...
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo   网站即将启动...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 启动成功后，请在浏览器中访问：
echo.
echo    🌐 http://localhost:5173
echo.
echo 按 Ctrl+C 可以停止服务器
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

call npm run dev

pause
