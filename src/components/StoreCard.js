import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import COLORS from '../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../constants/theme';

const StoreCard = ({ store, onPress, style }) => {
  return (
    <TouchableOpacity
      style={[styles.card, style, !store.isOpen && styles.cardClosed]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Store Header - inspired by Saudi grocery sign boards */}
      <View style={styles.headerContainer}>
        <Image
          source={{ uri: store.coverImage || store.image }}
          style={styles.coverImage}
          resizeMode="cover"
        />
        {/* Overlay gradient */}
        <View style={styles.headerOverlay} />

        {/* Badge */}
        {store.badge && (
          <View style={[styles.badge, { backgroundColor: store.badgeColor }]}>
            <Text style={styles.badgeText}>{store.badge}</Text>
          </View>
        )}

        {/* Closed overlay */}
        {!store.isOpen && (
          <View style={styles.closedOverlay}>
            <Text style={styles.closedText}>مغلق الآن</Text>
          </View>
        )}

        {/* Store name on header */}
        <View style={styles.storeNameContainer}>
          <Text style={styles.storeName} numberOfLines={1}>{store.name}</Text>
        </View>
      </View>

      {/* Store Info */}
      <View style={styles.infoContainer}>
        <View style={styles.statsRow}>
          {/* Rating */}
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>⭐</Text>
            <Text style={styles.statValue}>{store.rating}</Text>
            <Text style={styles.statLabel}>({store.reviewCount})</Text>
          </View>

          <View style={styles.divider} />

          {/* Distance */}
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>📍</Text>
            <Text style={styles.statValue}>{store.distance} كم</Text>
          </View>

          <View style={styles.divider} />

          {/* Delivery time */}
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>⏱️</Text>
            <Text style={styles.statValue}>{store.deliveryTime} د</Text>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.minOrderContainer}>
            <Text style={styles.minOrderLabel}>الحد الأدنى: </Text>
            <Text style={styles.minOrderValue}>{store.minimumOrder} ريال</Text>
          </View>
          <View style={[
            styles.deliveryFeeContainer,
            store.deliveryFee === 0 && styles.freeDelivery
          ]}>
            <Text style={[
              styles.deliveryFeeText,
              store.deliveryFee === 0 && styles.freeDeliveryText
            ]}>
              {store.deliveryFee === 0 ? 'توصيل مجاني' : `توصيل ${store.deliveryFee} ريال`}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.medium,
    marginBottom: SPACING.lg,
  },
  cardClosed: {
    opacity: 0.75,
  },
  headerContainer: {
    height: 130,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  badge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.bold,
  },
  closedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closedText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: 1,
  },
  storeNameContainer: {
    position: 'absolute',
    bottom: SPACING.md,
    right: SPACING.md,
    left: SPACING.md,
  },
  storeName: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    textAlign: 'right',
  },
  infoContainer: {
    padding: SPACING.lg,
  },
  statsRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  statItem: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  statIcon: {
    fontSize: 14,
    marginLeft: SPACING.xs,
  },
  statValue: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
    marginRight: SPACING.xs,
  },
  statLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
  },
  divider: {
    width: 1,
    height: 16,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.xs,
  },
  bottomRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  minOrderContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  minOrderLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
  },
  minOrderValue: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
  },
  deliveryFeeContainer: {
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  freeDelivery: {
    backgroundColor: COLORS.primaryBackground,
  },
  deliveryFeeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textSecondary,
  },
  freeDeliveryText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.semibold,
  },
});

export default StoreCard;
