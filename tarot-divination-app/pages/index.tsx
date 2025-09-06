import { NextPage } from 'next';
import Head from 'next/head';
import { useState, useEffect } from 'react';

const Home: NextPage = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      <Head>
        <title>塔羅占卜 - 探索內心的智慧 | Tarot Reading - Explore Inner Wisdom</title>
        <meta name="description" content="專業的塔羅牌占卜應用，用AI生成文青風格的解讀，為你的人生提供指引。支持11種語言，全球用戶都在使用。" />
        <meta name="keywords" content="塔羅牌,占卜,算命,AI,文青,心靈指引,tarot,divination,astrology" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="塔羅占卜 - 探索內心的智慧" />
        <meta property="og:description" content="專業的塔羅牌占卜應用，用AI生成文青風格的解讀" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="塔羅占卜 - 探索內心的智慧" />
        <meta name="twitter:description" content="專業的塔羅牌占卜應用，用AI生成文青風格的解讀" />
        <meta name="twitter:image" content="/og-image.jpg" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0f0f23" />
      </Head>

      <main style={{ 
        width: '100%', 
        height: '100vh', 
        margin: 0, 
        padding: 0,
        overflow: 'hidden'
      }}>
        {isClient && (
          <iframe
            src="/tarot-app.html"
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              overflow: 'hidden'
            }}
            title="塔羅占卜應用"
          />
        )}
      </main>
    </>
  );
};

export default Home;