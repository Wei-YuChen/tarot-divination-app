// AI API 服務
export class TarotAI {
  private apiKey: string;
  private baseURL: string;

  constructor(apiKey: string, baseURL: string = 'https://api.openai.com/v1') {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
  }

  async generateTarotReading(cards: any[], question?: string): Promise<string> {
    const prompt = this.buildPrompt(cards, question);
    
    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: '你是一位專業的塔羅牌占卜師，擅長用文青風格的優美文字為人們提供心靈指引。你的解讀充滿詩意和哲思，能夠觸動人心。'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 800,
          temperature: 0.8,
        }),
      });

      if (!response.ok) {
        throw new Error(`API請求失敗: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('AI API調用失敗:', error);
      return this.generateFallbackReading(cards);
    }
  }

  private buildPrompt(cards: any[], question?: string): string {
    const cardDescriptions = cards.map((card, index) => {
      const positions = ['過去', '現在', '未來'];
      return `${positions[index]}：${card.name} - ${card.meaning} (${card.element}元素)`;
    }).join('\n');

    return `請為以下三張塔羅牌生成一個文青風格的占卜解讀：

${cardDescriptions}

${question ? `求問者的問題：${question}` : ''}

請用優美的文字，結合詩意和哲思，為求問者提供指引。解讀應該：
1. 充滿詩意和文學性
2. 結合每張牌的元素屬性
3. 提供實用的生活建議
4. 語言優美，富有感染力
5. 長度控制在300-500字之間

請直接提供解讀內容，不需要額外的說明。`;
  }

  private generateFallbackReading(cards: any[]): string {
    const positions = ['過去', '現在', '未來'];
    
    return `在時光的長河中，你抽到了這三張牌：

【${positions[0]}】${cards[0].name}
${cards[0].description}
這張牌告訴我們，過去的經歷如同${cards[0].element}元素般，為你的人生奠定了基礎。

【${positions[1]}】${cards[1].name}
${cards[1].description}
當下的你正處於${cards[1].element}元素的影響下，這是一個重要的轉折點。

【${positions[2]}】${cards[2].name}
${cards[2].description}
未來將由${cards[2].element}元素主導，預示著新的可能性正在展開。

願這三張牌為你帶來智慧與勇氣，在人生的旅途中找到屬於自己的光芒。`;
  }
}

// 廣告管理系統
export class AdManager {
  private admobConfig: any;
  private isAdLoaded: boolean = false;

  constructor() {
    this.initializeAds();
  }

  private async initializeAds() {
    try {
      // 初始化 AdMob
      const { AdMobInterstitial } = await import('expo-ads-admob');
      
      // 設置測試廣告ID（生產環境需要替換為真實ID）
      this.admobConfig = {
        interstitialAdUnitId: __DEV__ 
          ? 'ca-app-pub-3940256099942544/1033173712' // 測試ID
          : 'ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx', // 生產ID
        bannerAdUnitId: __DEV__
          ? 'ca-app-pub-3940256099942544/6300978111' // 測試ID
          : 'ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx', // 生產ID
      };

      // 預載插屏廣告
      await this.preloadInterstitialAd();
    } catch (error) {
      console.error('廣告初始化失敗:', error);
    }
  }

  async showInterstitialAd(): Promise<boolean> {
    try {
      const { AdMobInterstitial } = await import('expo-ads-admob');
      
      if (this.isAdLoaded) {
        await AdMobInterstitial.showAdAsync();
        this.isAdLoaded = false;
        // 重新預載下一個廣告
        setTimeout(() => this.preloadInterstitialAd(), 1000);
        return true;
      }
      return false;
    } catch (error) {
      console.error('顯示插屏廣告失敗:', error);
      return false;
    }
  }

  private async preloadInterstitialAd() {
    try {
      const { AdMobInterstitial } = await import('expo-ads-admob');
      
      await AdMobInterstitial.setAdUnitID(this.admobConfig.interstitialAdUnitId);
      await AdMobInterstitial.requestAdAsync();
      this.isAdLoaded = true;
    } catch (error) {
      console.error('預載插屏廣告失敗:', error);
    }
  }

  async showBannerAd(): Promise<any> {
    try {
      const { AdMobBanner } = await import('expo-ads-admob');
      
      return {
        component: AdMobBanner,
        props: {
          adUnitID: this.admobConfig.bannerAdUnitId,
          bannerSize: 'smartBannerPortrait',
          servePersonalizedAds: true,
        }
      };
    } catch (error) {
      console.error('顯示橫幅廣告失敗:', error);
      return null;
    }
  }

  // 處理付費升級
  handlePremiumUpgrade() {
    // 這裡可以整合支付系統
    console.log('跳轉到付費升級頁面');
    // 實際實現中會跳轉到支付頁面或應用內購買
  }
}

// 使用統計和分析
export class AnalyticsManager {
  private events: any[] = [];

  trackEvent(eventName: string, properties?: any) {
    const event = {
      name: eventName,
      properties: properties || {},
      timestamp: new Date().toISOString(),
    };
    
    this.events.push(event);
    
    // 發送到分析服務
    this.sendToAnalytics(event);
  }

  private async sendToAnalytics(event: any) {
    try {
      // 這裡可以整合 Google Analytics, Mixpanel 等
      console.log('Analytics Event:', event);
      
      // 示例：發送到自定義端點
      // await fetch('/api/analytics', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(event)
      // });
    } catch (error) {
      console.error('發送分析數據失敗:', error);
    }
  }

  trackTarotReading(cards: any[], readingTime: number) {
    this.trackEvent('tarot_reading_completed', {
      cards: cards.map(card => card.name),
      reading_time: readingTime,
      timestamp: new Date().toISOString(),
    });
  }

  trackAdImpression(adType: string) {
    this.trackEvent('ad_impression', {
      ad_type: adType,
      timestamp: new Date().toISOString(),
    });
  }

  trackAdClick(adType: string) {
    this.trackEvent('ad_click', {
      ad_type: adType,
      timestamp: new Date().toISOString(),
    });
  }
}

// 配置管理
export class ConfigManager {
  private static instance: ConfigManager;
  private config: any;

  private constructor() {
    this.config = {
      // AI API 配置
      ai: {
        provider: 'openai', // 或 'anthropic', 'cohere' 等
        apiKey: process.env.OPENAI_API_KEY || '',
        model: 'gpt-3.5-turbo',
        maxTokens: 800,
        temperature: 0.8,
      },
      
      // 廣告配置
      ads: {
        enabled: true,
        interstitialFrequency: 3, // 每3次占卜顯示一次插屏廣告
        bannerEnabled: true,
        testMode: __DEV__,
      },
      
      // 應用配置
      app: {
        name: '塔羅占卜',
        version: '1.0.0',
        theme: 'dark',
        language: 'zh-TW',
      },
      
      // 功能開關
      features: {
        aiReading: true,
        fallbackReading: true,
        adSupport: true,
        analytics: true,
        premiumUpgrade: true,
      }
    };
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  getConfig(): any {
    return this.config;
  }

  updateConfig(key: string, value: any) {
    this.config[key] = value;
  }
}

// 導出單例實例
export const tarotAI = new TarotAI(process.env.OPENAI_API_KEY || '');
export const adManager = new AdManager();
export const analyticsManager = new AnalyticsManager();
export const configManager = ConfigManager.getInstance();
