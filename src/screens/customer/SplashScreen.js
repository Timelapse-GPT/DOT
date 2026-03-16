import React, { useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import COLORS from '../../constants/colors';
import { FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={styles.content}>
        {/* Logo Mark */}
        <View style={styles.logoMark}>
          <Text style={styles.logoIcon}>🛒</Text>
        </View>
        {/* App Name */}
        <Text style={styles.appName}>بقالة</Text>
        <Text style={styles.tagline}>أقرب بقالة • أسرع توصيل</Text>
      </View>
      <Text style={styles.footer}>توصيل الحي بأسرع وقت</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoMark: {
    width: 90,
    height: 90,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoIcon: {
    fontSize: 48,
  },
  appName: {
    fontSize: 52,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.white,
    letterSpacing: 2,
    marginBottom: 8,
  },
  tagline: {
    fontSize: FONT_SIZE.md,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: FONT_WEIGHT.medium,
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.6)',
  },
});

export default SplashScreen;
