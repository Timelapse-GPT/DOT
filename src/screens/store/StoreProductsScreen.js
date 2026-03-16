import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Image, Switch, Alert
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '../../data/mockData';

const StoreProductsScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [products, setProducts] = useState(MOCK_PRODUCTS.filter(p => p.storeId === '1'));
  const [activeCategory, setActiveCategory] = useState('all');

  const storeCategories = MOCK_CATEGORIES;

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.categoryId === activeCategory);

  const toggleAvailability = (productId) => {
    setProducts(prev =>
      prev.map(p => p.id === productId ? { ...p, isAvailable: !p.isAvailable } : p)
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>المنتجات</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ إضافة</Text>
        </TouchableOpacity>
      </View>

      {/* Category filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catList}
        style={styles.catScroll}
      >
        <TouchableOpacity
          style={[styles.catChip, activeCategory === 'all' && styles.catChipActive]}
          onPress={() => setActiveCategory('all')}
        >
          <Text style={[styles.catText, activeCategory === 'all' && styles.catTextActive]}>الكل</Text>
        </TouchableOpacity>
        {storeCategories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.catChip, activeCategory === cat.id && styles.catChipActive]}
            onPress={() => setActiveCategory(cat.id)}
          >
            <Text style={styles.catEmoji}>{cat.icon}</Text>
            <Text style={[styles.catText, activeCategory === cat.id && styles.catTextActive]}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stats */}
      <View style={styles.statsBar}>
        <Text style={styles.statsText}>
          {filteredProducts.filter(p => p.isAvailable).length} متاح /
          {' '}{filteredProducts.filter(p => !p.isAvailable).length} غير متاح
        </Text>
        <Text style={styles.statsTotal}>{filteredProducts.length} منتج</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {filteredProducts.map(product => (
          <View key={product.id} style={[styles.productRow, !product.isAvailable && styles.productRowUnavailable]}>
            <Image source={{ uri: product.image }} style={styles.productImg} />
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
              <Text style={styles.productUnit}>{product.unit}</Text>
              <Text style={styles.productPrice}>{product.price} ر.س</Text>
            </View>
            <View style={styles.productControls}>
              <Switch
                value={product.isAvailable}
                onValueChange={() => toggleAvailability(product.id)}
                trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
                thumbColor={product.isAvailable ? COLORS.primary : COLORS.textLight}
              />
              <Text style={[styles.availText, !product.isAvailable && styles.unavailText]}>
                {product.isAvailable ? 'متاح' : 'مؤقتًا'}
              </Text>
              <TouchableOpacity
                style={styles.editProductBtn}
                onPress={() => Alert.alert('تعديل المنتج', 'قريبًا')}
              >
                <Text style={styles.editProductText}>تعديل</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backBtn: { padding: SPACING.sm, width: 40, alignItems: 'center' },
  backIcon: { fontSize: 28, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary },
  headerTitle: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary },
  addBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  addBtnText: { color: COLORS.white, fontWeight: FONT_WEIGHT.bold, fontSize: FONT_SIZE.sm },
  catScroll: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  catList: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  catChip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  catChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  catEmoji: { fontSize: 14 },
  catText: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, fontWeight: FONT_WEIGHT.medium },
  catTextActive: { color: COLORS.white, fontWeight: FONT_WEIGHT.bold },
  statsBar: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
  },
  statsText: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  statsTotal: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary },
  content: { padding: SPACING.xl },
  productRow: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  productRowUnavailable: {
    opacity: 0.65,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  productImg: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.backgroundSecondary,
    marginLeft: SPACING.md,
  },
  productInfo: { flex: 1, alignItems: 'flex-end', marginLeft: SPACING.md },
  productName: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: 2,
  },
  productUnit: { fontSize: FONT_SIZE.xs, color: COLORS.textLight, textAlign: 'right' },
  productPrice: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, color: COLORS.primary },
  productControls: { alignItems: 'center', gap: 4 },
  availText: { fontSize: 10, color: COLORS.statusCompleted, fontWeight: FONT_WEIGHT.bold },
  unavailText: { color: COLORS.red },
  editProductBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  editProductText: { fontSize: 10, color: COLORS.textSecondary },
});

export default StoreProductsScreen;
