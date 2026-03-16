import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import COLORS from '../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../constants/theme';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, storeName, style }) => {
  const { getQuantity, addItem, removeItem } = useCart();
  const quantity = getQuantity(product.id);

  const handleAdd = () => {
    addItem(product, storeName);
  };

  const handleRemove = () => {
    removeItem(product.id);
  };

  return (
    <View style={[styles.card, style, !product.isAvailable && styles.unavailable]}>
      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
        />
        {product.badge && (
          <View style={[styles.badge, { backgroundColor: product.badgeColor }]}>
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        )}
        {!product.isAvailable && (
          <View style={styles.unavailableOverlay}>
            <Text style={styles.unavailableText}>غير متاح</Text>
          </View>
        )}
      </View>

      {/* Product Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.unit}>{product.unit}</Text>

        <View style={styles.priceRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{product.price.toFixed(1)}</Text>
            <Text style={styles.currency}> ر.س</Text>
          </View>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>{product.originalPrice.toFixed(1)}</Text>
          )}
        </View>

        {/* Quantity Controls */}
        {product.isAvailable && (
          <View style={styles.controls}>
            {quantity === 0 ? (
              <TouchableOpacity style={styles.addButton} onPress={handleAdd} activeOpacity={0.8}>
                <Text style={styles.addButtonText}>+ أضف</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.quantityControls}>
                <TouchableOpacity style={styles.qtyBtn} onPress={handleRemove}>
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyValue}>{quantity}</Text>
                <TouchableOpacity style={[styles.qtyBtn, styles.qtyBtnAdd]} onPress={handleAdd}>
                  <Text style={[styles.qtyBtnText, styles.qtyBtnAddText]}>+</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.small,
    width: '47%',
    marginBottom: SPACING.md,
  },
  unavailable: {
    opacity: 0.6,
  },
  imageContainer: {
    height: 110,
    position: 'relative',
    backgroundColor: COLORS.backgroundSecondary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: FONT_WEIGHT.bold,
  },
  unavailableOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  info: {
    padding: SPACING.md,
  },
  name: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: 2,
    lineHeight: 18,
  },
  unit: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    textAlign: 'right',
    marginBottom: SPACING.sm,
  },
  priceRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  priceContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'baseline',
  },
  price: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primary,
  },
  currency: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
  },
  originalPrice: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
    marginRight: SPACING.sm,
  },
  controls: {
    marginTop: SPACING.xs,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  quantityControls: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primaryBackground,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  qtyBtn: {
    width: 36,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
  },
  qtyBtnAdd: {
    backgroundColor: COLORS.primary,
  },
  qtyBtnText: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  qtyBtnAddText: {
    color: COLORS.white,
  },
  qtyValue: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primary,
    minWidth: 24,
    textAlign: 'center',
  },
});

export default ProductCard;
