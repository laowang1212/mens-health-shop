@echo off
echo ========================================
echo   男性健康生活馆 - 项目启动脚本
echo ========================================
echo.

echo [步骤 1/4] 检查 Node.js 安装...
node --version
if %errorlevel% neq 0 (
    echo.
    echo ❌ 错误：未检测到 Node.js
    echo.
    echo 请按以下步骤操作：
    echo 1. 确保已安装 Node.js
    echo 2. 关闭此命令行窗口
    echo 3. 重新打开命令行窗口
    echo 4. 再次运行此脚本
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Node.js 已安装
echo.

echo [步骤 2/4] 安装项目依赖...
echo 这可能需要几分钟时间，请耐心等待...
echo.
call npm install
if %errorlevel% neq 0 (
    echo.
    echo ❌ 依赖安装失败
    echo.
    echo 尝试使用国内镜像：
    npm config set registry https://registry.npmmirror.com
    npm install
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ 依赖安装完成
echo.

echo [步骤 3/4] 启动开发服务器...
echo.
echo 项目即将启动，请稍候...
echo.

echo [步骤 4/4] 打开浏览器
echo.
echo 启动成功后，请在浏览器中访问：
echo http://localhost:5173
echo.
echo 按 Ctrl+C 可以停止服务器
echo ========================================
echo.

call npm run dev

pause
