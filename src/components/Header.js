import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../constants/colors';
import { SPACING, FONT_SIZE, FONT_WEIGHT, HEADER_HEIGHT, SHADOWS } from '../constants/theme';

const Header = ({ title, showBack, onBack, rightComponent, transparent = false }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.container,
      { paddingTop: insets.top + SPACING.sm },
      transparent && styles.transparent
    ]}>
      {/* Right - Back button */}
      <View style={styles.side}>
        {showBack && (
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={[styles.backIcon, transparent && styles.whiteText]}>‹</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Center - Title */}
      <Text style={[styles.title, transparent && styles.whiteText]} numberOfLines={1}>
        {title}
      </Text>

      {/* Left - Custom right component */}
      <View style={styles.side}>
        {rightComponent}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    ...SHADOWS.small,
  },
  transparent: {
    backgroundColor: 'transparent',
    shadowOpacity: 0,
    elevation: 0,
  },
  side: {
    width: 44,
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  whiteText: {
    color: COLORS.white,
  },
  backButton: {
    padding: SPACING.sm,
  },
  backIcon: {
    fontSize: 28,
    color: COLORS.textPrimary,
    fontWeight: FONT_WEIGHT.bold,
  },
});

export default Header;
