@echo off
chcp 65001 >nul
echo 🔮 歡迎使用塔羅占卜應用！
echo ================================

REM 檢查 Node.js 版本
echo 📋 檢查環境...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 請先安裝 Node.js (版本 16 或更高)
    pause
    exit /b 1
)

echo ✅ Node.js 版本: 
node --version

REM 檢查是否已安裝依賴
if not exist "node_modules" (
    echo 📦 安裝依賴包...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ 依賴安裝失敗
        pause
        exit /b 1
    )
    echo ✅ 依賴安裝完成
) else (
    echo ✅ 依賴已安裝
)

REM 檢查環境變量文件
if not exist ".env.local" (
    echo ⚙️  創建環境配置文件...
    (
        echo # OpenAI API 配置
        echo OPENAI_API_KEY=your_openai_api_key_here
        echo.
        echo # 應用配置
        echo NEXT_PUBLIC_APP_URL=http://localhost:3000
        echo.
        echo # AdMob 配置 (可選)
        echo ADMOB_APP_ID=your_admob_app_id
        echo ADMOB_INTERSTITIAL_ID=your_interstitial_ad_unit_id
        echo ADMOB_BANNER_ID=your_banner_ad_unit_id
    ) > .env.local
    echo ✅ 已創建 .env.local 文件
    echo ⚠️  請編輯 .env.local 文件並填入你的 API 密鑰
)

REM 選擇運行模式
echo.
echo 🚀 選擇運行模式：
echo 1) Web 開發模式 (http://localhost:3000)
echo 2) Expo 開發模式 (移動端)
echo 3) 構建生產版本
echo 4) 部署到 Vercel
echo 5) 退出

set /p choice="請選擇 (1-5): "

if "%choice%"=="1" (
    echo 🌐 啟動 Web 開發服務器...
    npm run dev
) else if "%choice%"=="2" (
    echo 📱 啟動 Expo 開發模式...
    where expo >nul 2>&1
    if %errorlevel% neq 0 (
        echo 📦 安裝 Expo CLI...
        npm install -g @expo/cli
    )
    npm run expo:start
) else if "%choice%"=="3" (
    echo 🔨 構建生產版本...
    npm run build
    echo ✅ 構建完成！使用 'npm start' 啟動生產服務器
) else if "%choice%"=="4" (
    echo 🚀 部署到 Vercel...
    where vercel >nul 2>&1
    if %errorlevel% neq 0 (
        echo 📦 安裝 Vercel CLI...
        npm install -g vercel
    )
    vercel --prod
) else if "%choice%"=="5" (
    echo 👋 再見！
    exit /b 0
) else (
    echo ❌ 無效選擇
    pause
    exit /b 1
)

pause
