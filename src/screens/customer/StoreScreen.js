import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, TextInput, Animated
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { MOCK_STORES, MOCK_PRODUCTS, MOCK_CATEGORIES } from '../../data/mockData';
import ProductCard from '../../components/ProductCard';
import CartButton from '../../components/CartButton';

const StoreScreen = ({ route, navigation }) => {
  const { storeId } = route.params;
  const insets = useSafeAreaInsets();
  const store = MOCK_STORES.find(s => s.id === storeId);
  const storeProducts = MOCK_PRODUCTS.filter(p => p.storeId === storeId);
  const storeCategories = MOCK_CATEGORIES.filter(c => store.categories.includes(c.id));

  const [activeCategory, setActiveCategory] = useState(storeCategories[0]?.id || '1');
  const [search, setSearch] = useState('');
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const filteredProducts = storeProducts.filter(p => {
    const matchCat = p.categoryId === activeCategory;
    const matchSearch = search === '' || p.name.includes(search);
    return matchCat && matchSearch;
  });

  if (!store) return null;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Sticky compact header */}
      <Animated.View style={[styles.stickyHeader, { opacity: headerOpacity }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.stickyTitle} numberOfLines={1}>{store.name}</Text>
        <View style={{ width: 40 }} />
      </Animated.View>

      {/* Back button (always visible) */}
      <TouchableOpacity
        style={[styles.floatingBack, { top: insets.top + SPACING.md }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.floatingBackIcon}>‹</Text>
      </TouchableOpacity>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Store Hero Header - Saudi grocery sign feel */}
        <View style={styles.storeHero}>
          <Image source={{ uri: store.coverImage }} style={styles.coverImg} resizeMode="cover" />
          <View style={styles.heroOverlay} />
          {store.badge && (
            <View style={[styles.heroBadge, { backgroundColor: store.badgeColor }]}>
              <Text style={styles.heroBadgeText}>{store.badge}</Text>
            </View>
          )}
          <View style={styles.storeInfo}>
            <Text style={styles.storeName}>{store.name}</Text>
            <Text style={styles.storeAddress}>📍 {store.address}</Text>
            <View style={styles.storeStats}>
              <Text style={styles.statChip}>⭐ {store.rating}</Text>
              <Text style={styles.statChip}>⏱️ {store.deliveryTime} د</Text>
              <Text style={styles.statChip}>
                {store.deliveryFee === 0 ? '🚚 مجاني' : `🚚 ${store.deliveryFee} ر.س`}
              </Text>
            </View>
          </View>
        </View>

        {/* Minimum order notice */}
        <View style={styles.minOrderBanner}>
          <Text style={styles.minOrderText}>
            الحد الأدنى للطلب: {store.minimumOrder} ر.س
          </Text>
        </View>

        {/* Search inside store */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder={`ابحث في ${store.name}...`}
            placeholderTextColor={COLORS.textLight}
            value={search}
            onChangeText={setSearch}
            textAlign="right"
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>

        {/* Categories Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catList}
          style={styles.catScroll}
        >
          {storeCategories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catTab, activeCategory === cat.id && styles.catTabActive]}
              onPress={() => setActiveCategory(cat.id)}
            >
              <Text style={styles.catEmoji}>{cat.icon}</Text>
              <Text style={[styles.catLabel, activeCategory === cat.id && styles.catLabelActive]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Products Grid */}
        <View style={styles.productsSection}>
          <Text style={styles.productsCategoryTitle}>
            {storeCategories.find(c => c.id === activeCategory)?.icon}{' '}
            {storeCategories.find(c => c.id === activeCategory)?.name}
          </Text>

          {filteredProducts.length === 0 ? (
            <View style={styles.emptyProducts}>
              <Text style={styles.emptyIcon}>📭</Text>
              <Text style={styles.emptyText}>لا توجد منتجات في هذا التصنيف</Text>
            </View>
          ) : (
            <View style={styles.productsGrid}>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  storeName={store.name}
                />
              ))}
            </View>
          )}
        </View>

        <View style={{ height: 120 }} />
      </Animated.ScrollView>

      {/* Cart Button */}
      <CartButton onPress={() => navigation.navigate('Cart')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: COLORS.white,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    ...SHADOWS.small,
  },
  backBtn: {
    padding: SPACING.sm,
    width: 40,
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 28,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  stickyTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  floatingBack: {
    position: 'absolute',
    right: SPACING.xl,
    zIndex: 50,
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  floatingBackIcon: {
    fontSize: 24,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  storeHero: {
    height: 200,
    position: 'relative',
  },
  coverImg: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  heroBadge: {
    position: 'absolute',
    top: SPACING.lg,
    left: SPACING.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  heroBadgeText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  storeInfo: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: SPACING.xl,
    left: SPACING.xl,
  },
  storeName: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.extrabold,
    textAlign: 'right',
    marginBottom: SPACING.xs,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  storeAddress: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    marginBottom: SPACING.sm,
  },
  storeStats: {
    flexDirection: 'row-reverse',
    gap: SPACING.sm,
  },
  statChip: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: COLORS.white,
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.semibold,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  minOrderBanner: {
    backgroundColor: COLORS.primaryBackground,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    alignItems: 'flex-end',
  },
  minOrderText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
  },
  searchContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.xl,
    marginVertical: SPACING.md,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    ...SHADOWS.small,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.md,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
  },
  searchIcon: {
    fontSize: 16,
    marginLeft: SPACING.sm,
  },
  catScroll: {
    backgroundColor: COLORS.white,
    marginBottom: SPACING.sm,
  },
  catList: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  catTab: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    gap: SPACING.xs,
  },
  catTabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  catEmoji: {
    fontSize: 16,
  },
  catLabel: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textSecondary,
  },
  catLabelActive: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
  },
  productsSection: {
    paddingHorizontal: SPACING.xl,
  },
  productsCategoryTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.md,
  },
  productsGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emptyProducts: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZE.md,
  },
});

export default StoreScreen;
