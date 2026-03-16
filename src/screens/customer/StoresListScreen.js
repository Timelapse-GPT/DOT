import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  TextInput
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';
import { MOCK_STORES } from '../../data/mockData';
import StoreCard from '../../components/StoreCard';

const FILTER_OPTIONS = [
  { id: 'all', label: 'الكل' },
  { id: 'open', label: 'مفتوح الآن' },
  { id: 'fast', label: 'الأسرع' },
  { id: 'free_delivery', label: 'توصيل مجاني' },
  { id: 'top_rated', label: 'الأعلى تقييمًا' },
];

const StoresListScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredStores = MOCK_STORES.filter(store => {
    const matchesSearch = store.name.includes(search) || search === '';
    if (activeFilter === 'open') return matchesSearch && store.isOpen;
    if (activeFilter === 'fast') return matchesSearch && parseInt(store.deliveryTime) <= 15;
    if (activeFilter === 'free_delivery') return matchesSearch && store.deliveryFee === 0;
    if (activeFilter === 'top_rated') return matchesSearch && store.rating >= 4.7;
    return matchesSearch;
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>البقالات القريبة</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن بقالة..."
            placeholderTextColor={COLORS.textLight}
            value={search}
            onChangeText={setSearch}
            textAlign="right"
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>
      </View>

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterList}
        style={styles.filterScroll}
      >
        {FILTER_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.id}
            style={[styles.filterChip, activeFilter === opt.id && styles.filterChipActive]}
            onPress={() => setActiveFilter(opt.id)}
          >
            <Text style={[styles.filterText, activeFilter === opt.id && styles.filterTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results count */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>{filteredStores.length} بقالة</Text>
        <Text style={styles.locationNote}>📍 حي الملك فهد، الرياض</Text>
      </View>

      {/* Stores List */}
      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {filteredStores.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🏪</Text>
            <Text style={styles.emptyText}>لا توجد بقالات تطابق البحث</Text>
          </View>
        ) : (
          filteredStores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onPress={() => {
                if (store.isOpen) {
                  navigation.navigate('Store', { storeId: store.id });
                }
              }}
            />
          ))
        )}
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
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backBtn: {
    padding: SPACING.sm,
    width: 40,
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: COLORS.textPrimary,
    fontWeight: FONT_WEIGHT.bold,
  },
  headerTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  searchWrapper: {
    padding: SPACING.xl,
    backgroundColor: COLORS.white,
  },
  searchContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.lg,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
  },
  searchIcon: {
    fontSize: 16,
    marginLeft: SPACING.sm,
  },
  filterScroll: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  filterList: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.md,
    gap: SPACING.sm,
  },
  filterChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
  },
  filterTextActive: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
  },
  resultsHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  resultsCount: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
  },
  locationNote: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
  },
});

export default StoresListScreen;
