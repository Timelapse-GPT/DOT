import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions,
  ScrollView, StatusBar
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: 1,
    emoji: '🏪',
    title: 'أقرب بقالة في حيّك',
    description: 'اكتشف أقرب البقالات من موقعك وتصفّح منتجاتها بكل سهولة',
    bg: COLORS.primary,
  },
  {
    id: 2,
    emoji: '⚡',
    title: 'طلبك عندك خلال دقائق',
    description: 'استلم طلبك بأسرع وقت ممكن. البقالة القريبة منك جاهزة لتوصيلك',
    bg: '#146B2E',
  },
  {
    id: 3,
    emoji: '🛒',
    title: 'كل احتياجك اليومي',
    description: 'مياه، خبز، حليب، سناكات وأكثر — كل ما تحتاجه في تطبيق واحد',
    bg: COLORS.primaryDark,
  },
];

const OnboardingScreen = ({ navigation }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const insets = useSafeAreaInsets();

  const handleScroll = (e) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(idx);
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (activeIndex + 1) * width, animated: true });
    } else {
      navigation.replace('Login');
    }
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const bg = SLIDES[activeIndex].bg;

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar barStyle="light-content" />

      {/* Skip */}
      <TouchableOpacity
        style={[styles.skipButton, { top: insets.top + SPACING.lg }]}
        onPress={handleSkip}
      >
        <Text style={styles.skipText}>تخطّى</Text>
      </TouchableOpacity>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
      >
        {SLIDES.map((slide) => (
          <View key={slide.id} style={[styles.slide, { width }]}>
            <Text style={styles.emoji}>{slide.emoji}</Text>
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIndex && styles.activeDot]}
          />
        ))}
      </View>

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.nextButton, { marginBottom: insets.bottom + SPACING.xl }]}
        onPress={handleNext}
        activeOpacity={0.9}
      >
        <Text style={styles.nextText}>
          {activeIndex === SLIDES.length - 1 ? 'ابدأ الآن' : 'التالي'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  skipButton: {
    position: 'absolute',
    left: SPACING.xl,
    zIndex: 10,
    padding: SPACING.sm,
  },
  skipText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FONT_SIZE.md,
  },
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxxl,
    paddingTop: 80,
  },
  emoji: {
    fontSize: 80,
    marginBottom: SPACING.xxxl,
  },
  title: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 38,
  },
  description: {
    fontSize: FONT_SIZE.md,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: FONT_WEIGHT.regular,
  },
  dots: {
    flexDirection: 'row',
    marginBottom: SPACING.xxl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: COLORS.white,
    width: 24,
    borderRadius: 4,
  },
  nextButton: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xxxl * 2,
    marginTop: SPACING.md,
  },
  nextText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.lg,
  },
});

export default OnboardingScreen;
