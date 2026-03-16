import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Alert
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

const CartScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { cart, totalItems, subtotal, addItem, removeItem, clearCart } = useCart();

  const deliveryFee = 5;
  const total = subtotal + deliveryFee;

  const handleClearCart = () => {
    Alert.alert(
      'إفراغ السلة',
      'هل أنت متأكد من إفراغ السلة؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'نعم', onPress: clearCart, style: 'destructive' },
      ]
    );
  };

  if (totalItems === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>سلة المشتريات</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>السلة فارغة</Text>
          <Text style={styles.emptySubtitle}>أضف منتجات من البقالة لتبدأ طلبك</Text>
          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => navigation.navigate('StoresList')}
            activeOpacity={0.9}
          >
            <Text style={styles.shopBtnText}>تصفح البقالات</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>سلة المشتريات ({totalItems})</Text>
        <TouchableOpacity onPress={handleClearCart} style={styles.clearBtn}>
          <Text style={styles.clearText}>إفراغ</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Store info */}
        <View style={styles.storeInfo}>
          <Text style={styles.storeIcon}>🏪</Text>
          <Text style={styles.storeName}>{cart.storeName}</Text>
        </View>

        {/* Items */}
        <View style={styles.itemsContainer}>
          {cart.items.map((item) => (
            <View key={item.productId} style={styles.itemRow}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.itemUnit}>{item.unit}</Text>
                <Text style={styles.itemPrice}>{(item.price * item.quantity).toFixed(1)} ر.س</Text>
              </View>
              <View style={styles.itemControls}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => removeItem(item.productId)}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyValue}>{item.quantity}</Text>
                <TouchableOpacity
                  style={[styles.qtyBtn, styles.qtyBtnAdd]}
                  onPress={() => addItem({ id: item.productId, ...item, storeId: cart.storeId }, cart.storeName)}
                >
                  <Text style={[styles.qtyBtnText, { color: COLORS.white }]}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Add more items */}
        <TouchableOpacity
          style={styles.addMoreBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.addMoreText}>+ إضافة منتجات أخرى</Text>
        </TouchableOpacity>

        {/* Order Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>ملخص الطلب</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryValue}>{subtotal.toFixed(1)} ر.س</Text>
            <Text style={styles.summaryLabel}>المجموع الفرعي</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryValue}>{deliveryFee} ر.س</Text>
            <Text style={styles.summaryLabel}>رسوم التوصيل</Text>
          </View>
          <View style={[styles.summaryRow, styles.summaryTotal]}>
            <Text style={styles.totalValue}>{total.toFixed(1)} ر.س</Text>
            <Text style={styles.totalLabel}>الإجمالي</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Checkout Button */}
      <View style={[styles.checkoutContainer, { paddingBottom: insets.bottom + SPACING.md }]}>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate('Checkout')}
          activeOpacity={0.9}
        >
          <Text style={styles.checkoutTotal}>{total.toFixed(1)} ر.س</Text>
          <Text style={styles.checkoutText}>إتمام الطلب</Text>
          <Text style={styles.checkoutArrow}>←</Text>
        </TouchableOpacity>
      </View>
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
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  headerTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  clearBtn: {
    padding: SPACING.sm,
  },
  clearText: {
    color: COLORS.red,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  emptySubtitle: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  shopBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xxxl,
  },
  shopBtnText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.md,
  },
  storeInfo: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: SPACING.xl,
    backgroundColor: COLORS.white,
    margin: SPACING.xl,
    borderRadius: RADIUS.lg,
    ...SHADOWS.small,
  },
  storeIcon: {
    fontSize: 24,
    marginLeft: SPACING.md,
  },
  storeName: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
  },
  itemsContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.xl,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.small,
    marginBottom: SPACING.md,
  },
  itemRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.backgroundSecondary,
    marginLeft: SPACING.md,
  },
  itemInfo: {
    flex: 1,
    alignItems: 'flex-end',
    marginLeft: SPACING.md,
  },
  itemName: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: 2,
  },
  itemUnit: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  itemPrice: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primary,
  },
  itemControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  qtyBtn: {
    width: 32,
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
  qtyValue: {
    width: 32,
    textAlign: 'center',
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
  },
  addMoreBtn: {
    marginHorizontal: SPACING.xl,
    padding: SPACING.lg,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    borderStyle: 'dashed',
    marginBottom: SPACING.lg,
  },
  addMoreText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.semibold,
    fontSize: FONT_SIZE.sm,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.xl,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    ...SHADOWS.small,
  },
  summaryTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    paddingBottom: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  summaryLabel: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textPrimary,
  },
  summaryTotal: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
    marginTop: SPACING.sm,
  },
  totalLabel: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.primary,
  },
  checkoutContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    padding: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  checkoutBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  checkoutTotal: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.md,
  },
  checkoutText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.lg,
  },
  checkoutArrow: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xl,
  },
});

export default CartScreen;
