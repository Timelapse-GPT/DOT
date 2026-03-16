import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  TextInput, StatusBar, Image
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { MOCK_STORES, MOCK_CATEGORIES, QUICK_ORDER_ITEMS } from '../../data/mockData';
import StoreCard from '../../components/StoreCard';

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { location, user } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const openStores = MOCK_STORES.filter(s => s.isOpen);
  const nearestStore = openStores[0];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[0]}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.locationContainer}>
              <Text style={styles.locationIcon}>📍</Text>
              <View>
                <Text style={styles.locationLabel}>موقعك الحالي</Text>
                <Text style={styles.locationText} numberOfLines={1}>
                  {location.district}، {location.city} ‹
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => navigation.navigate('Orders')}
            >
              <Text style={styles.notifIcon}>🔔</Text>
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="ابحث عن منتج أو بقالة..."
              placeholderTextColor={COLORS.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => navigation.navigate('StoresList')}
              textAlign="right"
            />
            <Text style={styles.searchIcon}>🔍</Text>
          </View>
        </View>

        {/* Hero Banner - Saudi grocery feel */}
        <View style={styles.heroBanner}>
          <View style={styles.heroBannerContent}>
            <Text style={styles.heroTitle}>كل احتياجك اليومي</Text>
            <Text style={styles.heroSubtitle}>من أقرب بقالة في حيّك</Text>
            <TouchableOpacity
              style={styles.heroBtn}
              onPress={() => navigation.navigate('StoresList')}
              activeOpacity={0.9}
            >
              <Text style={styles.heroBtnText}>اطلب الآن ←</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.heroBannerEmoji}>🛒</Text>
        </View>

        {/* Quick Order */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>طلب سريع ⚡</Text>
            <Text style={styles.sectionSubtitle}>اضغط واطلب فورًا</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickList}>
            {QUICK_ORDER_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.quickItem}
                onPress={() => navigation.navigate('StoresList')}
                activeOpacity={0.85}
              >
                <Text style={styles.quickItemIcon}>{item.icon}</Text>
                <Text style={styles.quickItemName}>{item.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>التصنيفات</Text>
            <TouchableOpacity onPress={() => navigation.navigate('StoresList')}>
              <Text style={styles.seeAll}>عرض الكل</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
            {MOCK_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryItem}
                onPress={() => navigation.navigate('StoresList')}
                activeOpacity={0.85}
              >
                <View style={[styles.categoryIcon, { backgroundColor: cat.color + '20' }]}>
                  <Text style={styles.categoryEmoji}>{cat.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Nearest Stores */}
        <View style={[styles.section, styles.lastSection]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>البقالات القريبة 📍</Text>
            <TouchableOpacity onPress={() => navigation.navigate('StoresList')}>
              <Text style={styles.seeAll}>عرض الكل</Text>
            </TouchableOpacity>
          </View>
          {MOCK_STORES.slice(0, 3).map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onPress={() => store.isOpen && navigation.navigate('Store', { storeId: store.id })}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  locationContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
  },
  locationIcon: {
    fontSize: 20,
    marginLeft: SPACING.sm,
  },
  locationLabel: {
    fontSize: FONT_SIZE.xs,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'right',
  },
  locationText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.white,
    textAlign: 'right',
  },
  notifBtn: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifIcon: {
    fontSize: 18,
  },
  searchContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.sm,
  },
  searchIcon: {
    fontSize: 18,
    marginLeft: SPACING.sm,
  },
  heroBanner: {
    margin: SPACING.xl,
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  heroBannerContent: {
    flex: 1,
  },
  heroTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.white,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  heroSubtitle: {
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'right',
    marginBottom: SPACING.lg,
  },
  heroBtn: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.full,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    alignSelf: 'flex-end',
  },
  heroBtnText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  heroBannerEmoji: {
    fontSize: 64,
    marginRight: SPACING.xl,
  },
  section: {
    marginBottom: SPACING.md,
  },
  lastSection: {
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.xxxl,
  },
  sectionHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  sectionSubtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
  seeAll: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.sm,
  },
  quickList: {
    paddingHorizontal: SPACING.xl,
    gap: SPACING.md,
  },
  quickItem: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    alignItems: 'center',
    width: 80,
    ...SHADOWS.small,
  },
  quickItemIcon: {
    fontSize: 28,
    marginBottom: SPACING.sm,
  },
  quickItemName: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  categoryList: {
    paddingHorizontal: SPACING.xl,
    gap: SPACING.md,
  },
  categoryItem: {
    alignItems: 'center',
    width: 68,
  },
  categoryIcon: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  categoryEmoji: {
    fontSize: 26,
  },
  categoryName: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default HomeScreen;
