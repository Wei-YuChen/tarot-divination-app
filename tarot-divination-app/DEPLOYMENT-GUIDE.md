# 塔羅占卜應用 - Vercel 部署指南

## 🚀 快速部署到 Vercel

### 方法一：使用 Vercel CLI (推薦)

#### 1. 安裝 Vercel CLI
```bash
npm install -g vercel
```

#### 2. 登錄 Vercel
```bash
vercel login
```

#### 3. 部署應用
```bash
cd C:\tarot-divination-app
vercel --prod
```

### 方法二：使用 GitHub + Vercel Dashboard

#### 1. 創建 GitHub 倉庫
```bash
cd C:\tarot-divination-app
git init
git add .
git commit -m "Initial commit: Tarot Divination App"
git branch -M main
git remote add origin https://github.com/yourusername/tarot-divination-app.git
git push -u origin main
```

#### 2. 連接 Vercel
1. 訪問 [vercel.com](https://vercel.com)
2. 點擊 "New Project"
3. 選擇你的 GitHub 倉庫
4. 點擊 "Deploy"

## 📁 項目結構

```
tarot-divination-app/
├── pages/
│   └── index.tsx          # Next.js 主頁
├── public/
│   ├── tarot-app.html     # 主要應用文件
│   ├── favicon.ico        # 網站圖標
│   └── og-image.jpg       # 社交媒體圖片
├── package.json           # 依賴配置
├── vercel.json            # Vercel 配置
└── README.md              # 項目說明
```

## ⚙️ 環境變量設置

在 Vercel Dashboard 中設置：

```
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
OPENAI_API_KEY=your_openai_api_key (可選)
```

## 🌍 自定義域名

### 1. 購買域名
推薦域名：
- `tarot-reading.com`
- `tarot-divination.app`
- `mytarot.app`

### 2. 配置 DNS
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com

Type: A
Name: @
Value: 76.76.19.61
```

### 3. 在 Vercel 中添加域名
1. 進入項目設置
2. 點擊 "Domains"
3. 添加你的域名
4. 驗證 DNS 設置

## 📊 性能優化

### 1. 啟用 Vercel Analytics
```bash
npm install @vercel/analytics
```

### 2. 配置緩存
```json
{
  "headers": [
    {
      "source": "/tarot-app.html",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 3. 圖片優化
- 使用 WebP 格式
- 設置適當的壓縮
- 啟用 CDN 緩存

## 🔧 部署後配置

### 1. 設置重定向
```json
{
  "redirects": [
    {
      "source": "/",
      "destination": "/tarot-app.html",
      "permanent": false
    }
  ]
}
```

### 2. 配置 SEO
- 設置 meta 標籤
- 添加 sitemap.xml
- 配置 robots.txt

### 3. 啟用 HTTPS
Vercel 自動提供 HTTPS，無需額外配置。

## 📈 監控和分析

### 1. Vercel Analytics
- 頁面瀏覽量
- 用戶行為
- 性能指標

### 2. Google Analytics
```html
<!-- 添加到 tarot-app.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🚀 部署命令

### 完整部署流程
```bash
# 1. 進入項目目錄
cd C:\tarot-divination-app

# 2. 安裝依賴
npm install

# 3. 本地測試
npm run dev

# 4. 部署到 Vercel
vercel --prod

# 5. 設置自定義域名 (可選)
vercel domains add your-domain.com
```

## 🎯 部署檢查清單

- [ ] 項目文件完整
- [ ] package.json 配置正確
- [ ] vercel.json 設置完成
- [ ] 環境變量配置
- [ ] 域名 DNS 設置
- [ ] HTTPS 證書有效
- [ ] 性能優化完成
- [ ] 分析工具配置
- [ ] SEO 設置完成

## 🔍 故障排除

### 常見問題

1. **部署失敗**
   - 檢查 package.json 語法
   - 確認所有依賴已安裝
   - 查看 Vercel 日誌

2. **頁面無法加載**
   - 檢查文件路徑
   - 確認 public 目錄結構
   - 驗證 HTML 語法

3. **性能問題**
   - 啟用 Vercel Analytics
   - 優化圖片大小
   - 檢查緩存設置

## 📞 支持

如果遇到問題：
1. 查看 Vercel 文檔
2. 檢查 GitHub Issues
3. 聯繫 Vercel 支持

部署完成後，你的塔羅牌應用將在全球 CDN 上運行，為用戶提供快速穩定的體驗！
