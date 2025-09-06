import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { motion } from 'framer-motion';

const { width } = Dimensions.get('window');

// 塔羅牌數據
const tarotCards = [
  { id: 1, name: '愚者', meaning: '新的開始', image: '🃏', element: '風', description: '代表新的冒險和無限的可能性' },
  { id: 2, name: '魔術師', meaning: '意志力', image: '🎩', element: '火', description: '擁有實現目標的能力和技巧' },
  { id: 3, name: '女祭司', meaning: '直覺', image: '🌙', element: '水', description: '內在智慧和潛意識的指引' },
  { id: 4, name: '皇后', meaning: '豐盛', image: '👑', element: '土', description: '創造力和母性的力量' },
  { id: 5, name: '皇帝', meaning: '權威', image: '🏛️', element: '火', description: '結構、秩序和領導力' },
  { id: 6, name: '教皇', meaning: '傳統', image: '⛪', element: '土', description: '精神指導和傳統智慧' },
  { id: 7, name: '戀人', meaning: '愛情', image: '💕', element: '風', description: '關係、選擇和和諧' },
  { id: 8, name: '戰車', meaning: '勝利', image: '🏎️', element: '水', description: '意志力和決心的勝利' },
  { id: 9, name: '力量', meaning: '勇氣', image: '💪', element: '火', description: '內在力量和溫柔的控制' },
  { id: 10, name: '隱者', meaning: '內省', image: '🕯️', element: '土', description: '尋求真理和內在指引' },
  { id: 11, name: '命運之輪', meaning: '變化', image: '🎡', element: '風', description: '命運的轉變和循環' },
  { id: 12, name: '正義', meaning: '平衡', image: '⚖️', element: '風', description: '公平、真理和因果' },
  { id: 13, name: '倒吊人', meaning: '犧牲', image: '🙃', element: '水', description: '不同的觀點和犧牲' },
  { id: 14, name: '死神', meaning: '轉變', image: '💀', element: '水', description: '結束和新的開始' },
  { id: 15, name: '節制', meaning: '平衡', image: '🍷', element: '火', description: '平衡、調和和耐心' },
  { id: 16, name: '惡魔', meaning: '束縛', image: '😈', element: '土', description: '物質束縛和誘惑' },
  { id: 17, name: '塔', meaning: '破壞', image: '🗼', element: '火', description: '突然的變化和覺醒' },
  { id: 18, name: '星星', meaning: '希望', image: '⭐', element: '風', description: '希望、靈感和指引' },
  { id: 19, name: '月亮', meaning: '幻覺', image: '🌙', element: '水', description: '潛意識和幻覺' },
  { id: 20, name: '太陽', meaning: '成功', image: '☀️', element: '火', description: '快樂、成功和活力' },
  { id: 21, name: '審判', meaning: '重生', image: '📯', element: '火', description: '覺醒和新的開始' },
  { id: 22, name: '世界', meaning: '完成', image: '🌍', element: '土', description: '完成、成就和旅行' }
];

// 廣告組件
const AdBanner = ({ onPress }) => (
  <TouchableOpacity style={styles.adBanner} onPress={onPress}>
    <LinearGradient
      colors={['rgba(255, 215, 0, 0.1)', 'rgba(255, 165, 0, 0.1)']}
      style={styles.adGradient}
    >
      <View style={styles.adContent}>
        <Ionicons name="star" size={20} color="#FFD700" />
        <Text style={styles.adText}>解鎖更多塔羅牌解讀</Text>
        <Ionicons name="chevron-forward" size={16} color="#FFD700" />
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

// 文青風格的卡片組件
const TarotCard = ({ card, index, isRevealed, onPress }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, rotateY: 180 }}
    animate={{ 
      opacity: 1, 
      y: 0, 
      rotateY: isRevealed ? 0 : 180,
      scale: isRevealed ? 1.05 : 1
    }}
    transition={{ 
      duration: 0.8,
      delay: index * 0.2,
      type: "spring",
      stiffness: 100
    }}
    style={styles.cardContainer}
    onClick={onPress}
  >
    <View style={[styles.card, isRevealed && styles.cardRevealed]}>
      {isRevealed ? (
        <View style={styles.cardFront}>
          <Text style={styles.cardEmoji}>{card.image}</Text>
          <Text style={styles.cardName}>{card.name}</Text>
          <Text style={styles.cardMeaning}>{card.meaning}</Text>
          <View style={styles.cardBorder} />
        </View>
      ) : (
        <View style={styles.cardBack}>
          <Text style={styles.cardBackEmoji}>🔮</Text>
          <Text style={styles.cardBackText}>塔羅</Text>
        </View>
      )}
    </View>
  </motion.div>
);

// 詩意文字組件
const PoeticText = ({ children, style }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1, delay: 0.5 }}
  >
    <Text style={[styles.poeticText, style]}>{children}</Text>
  </motion.div>
);

// 主要塔羅牌應用組件
const TarotDivinationApp = () => {
  const [cards, setCards] = React.useState([]);
  const [revealedCards, setRevealedCards] = React.useState([]);
  const [isDrawing, setIsDrawing] = React.useState(false);
  const [showResult, setShowResult] = React.useState(false);
  const [reading, setReading] = React.useState('');

  const drawCards = () => {
    setIsDrawing(true);
    setShowResult(false);
    
    // 隨機選擇3張牌
    const shuffled = [...tarotCards].sort(() => 0.5 - Math.random());
    const threeCards = shuffled.slice(0, 3);
    
    setTimeout(() => {
      setCards(threeCards);
      setIsDrawing(false);
      revealCards(threeCards);
    }, 2000);
  };

  const revealCards = (cardsToReveal) => {
    cardsToReveal.forEach((_, index) => {
      setTimeout(() => {
        setRevealedCards(prev => [...prev, index]);
      }, index * 500);
    });
    
    // 所有牌翻開後生成解讀
    setTimeout(() => {
      generateReading(cardsToReveal);
    }, cardsToReveal.length * 500 + 1000);
  };

  const generateReading = async (selectedCards) => {
    try {
      const result = await callAIAPI(selectedCards);
      setReading(result);
      setShowResult(true);
    } catch (error) {
      const fallback = generateFallbackReading(selectedCards);
      setReading(fallback);
      setShowResult(true);
    }
  };

  const callAIAPI = async (cards) => {
    // 這裡會調用實際的AI API
    const prompt = `請為以下三張塔羅牌生成一個文青風格的占卜解讀：
    過去：${cards[0].name} - ${cards[0].meaning}
    現在：${cards[1].name} - ${cards[1].meaning}
    未來：${cards[2].name} - ${cards[2].meaning}
    
    請用優美的文字，結合詩意和哲思，為求問者提供指引。`;
    
    // 模擬API調用
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(generateFallbackReading(cards));
      }, 1500);
    });
  };

  const generateFallbackReading = (cards) => {
    return `在時光的長河中，你抽到了這三張牌：

【過去】${cards[0].name}
${cards[0].description}
這張牌告訴我們，過去的經歷如同${cards[0].element}元素般，為你的人生奠定了基礎。

【現在】${cards[1].name}
${cards[1].description}
當下的你正處於${cards[1].element}元素的影響下，這是一個重要的轉折點。

【未來】${cards[2].name}
${cards[2].description}
未來將由${cards[2].element}元素主導，預示著新的可能性正在展開。

願這三張牌為你帶來智慧與勇氣，在人生的旅途中找到屬於自己的光芒。`;
  };

  const handleAdPress = () => {
    // 處理廣告點擊，跳轉到付費版本
    console.log('跳轉到付費版本');
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#0f0f23', '#1a1a2e', '#16213e']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <PoeticText style={styles.title}>塔羅占卜</PoeticText>
          <PoeticText style={styles.subtitle}>探索內心的智慧</PoeticText>
        </View>

        <View style={styles.content}>
          {cards.length === 0 && (
            <View style={styles.welcomeSection}>
              <PoeticText style={styles.welcomeText}>
                在靜謐的夜晚{'\n'}
                讓古老的智慧為你指引方向{'\n'}
                三張牌，三種啟示
              </PoeticText>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <TouchableOpacity style={styles.drawButton} onPress={drawCards}>
                  <LinearGradient
                    colors={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
                    style={styles.buttonGradient}
                  >
                    <Ionicons name="sparkles" size={24} color="#fff" />
                    <Text style={styles.drawButtonText}>開始占卜</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </motion.div>
            </View>
          )}

          {isDrawing && (
            <View style={styles.drawingSection}>
              <PoeticText style={styles.drawingText}>
                正在為你抽取牌卡...
              </PoeticText>
              <View style={styles.loadingCards}>
                {[1, 2, 3].map((index) => (
                  <motion.div
                    key={index}
                    animate={{ 
                      rotateY: [0, 180, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 1.5,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                    style={styles.loadingCard}
                  >
                    <Text style={styles.loadingCardEmoji}>🔮</Text>
                  </motion.div>
                ))}
              </View>
            </View>
          )}

          {cards.length > 0 && !showResult && (
            <View style={styles.cardsSection}>
              <PoeticText style={styles.cardsTitle}>你的牌卡</PoeticText>
              <View style={styles.cardsContainer}>
                {cards.map((card, index) => (
                  <TarotCard
                    key={card.id}
                    card={card}
                    index={index}
                    isRevealed={revealedCards.includes(index)}
                    onPress={() => {}}
                  />
                ))}
              </View>
            </View>
          )}

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={styles.resultSection}
            >
              <PoeticText style={styles.resultTitle}>占卜結果</PoeticText>
              <View style={styles.resultCard}>
                <Text style={styles.resultText}>{reading}</Text>
              </View>
              
              <AdBanner onPress={handleAdPress} />
              
              <TouchableOpacity 
                style={styles.newReadingButton} 
                onPress={() => {
                  setCards([]);
                  setRevealedCards([]);
                  setShowResult(false);
                  setReading('');
                }}
              >
                <Text style={styles.newReadingButtonText}>重新占卜</Text>
              </TouchableOpacity>
            </motion.div>
          )}
        </View>
      </LinearGradient>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textShadowColor: 'rgba(255, 255, 255, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#b8c5d1',
    fontStyle: 'italic',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  welcomeSection: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  welcomeText: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 50,
    fontStyle: 'italic',
    textShadowColor: 'rgba(255, 255, 255, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  drawButton: {
    borderRadius: 30,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingHorizontal: 40,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  drawButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  drawingSection: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  drawingText: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 40,
    fontStyle: 'italic',
  },
  loadingCards: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  loadingCard: {
    width: 80,
    height: 120,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  loadingCardEmoji: {
    fontSize: 30,
  },
  cardsSection: {
    paddingVertical: 40,
  },
  cardsTitle: {
    fontSize: 28,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '600',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 40,
  },
  cardContainer: {
    perspective: 1000,
  },
  card: {
    width: 100,
    height: 150,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backfaceVisibility: 'hidden',
  },
  cardRevealed: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  cardFront: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  cardEmoji: {
    fontSize: 35,
    marginBottom: 8,
  },
  cardName: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  cardMeaning: {
    fontSize: 10,
    color: '#b8c5d1',
    textAlign: 'center',
  },
  cardBorder: {
    position: 'absolute',
    top: 5,
    left: 5,
    right: 5,
    bottom: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 10,
  },
  cardBack: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  cardBackEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  cardBackText: {
    fontSize: 12,
    color: '#b8c5d1',
    fontWeight: '500',
  },
  resultSection: {
    paddingVertical: 40,
  },
  resultTitle: {
    fontSize: 28,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 25,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  resultText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 26,
    textAlign: 'left',
  },
  adBanner: {
    marginBottom: 30,
    borderRadius: 15,
    overflow: 'hidden',
  },
  adGradient: {
    padding: 15,
  },
  adContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adText: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 10,
  },
  newReadingButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  newReadingButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  poeticText: {
    color: '#fff',
  },
});

export default TarotDivinationApp;
