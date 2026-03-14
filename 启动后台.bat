@echo off
chcp 65001 >nul
cls
echo.
echo ========================================
echo   客服消息管理后台 - 启动脚本
echo ========================================
echo.

echo 正在检查 Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ❌ 错误：未检测到 Node.js
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js 已检测
echo.

echo 正在启动后台管理服务器...
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo   后台管理即将启动...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 启动成功后，请在浏览器中访问：
echo.
echo    🌐 http://localhost:5173/index-admin.html
echo.
echo 按 Ctrl+C 可以停止服务器
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

call npm run dev

pause
