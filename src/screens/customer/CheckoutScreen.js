import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import { useApp } from '../../context/AppContext';
import { PAYMENT_METHODS } from '../../data/mockData';

const CheckoutScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { cart, subtotal, clearCart } = useCart();
  const { addresses, selectedAddress, setSelectedAddress, placeOrder } = useApp();
  const [selectedPayment, setSelectedPayment] = useState(PAYMENT_METHODS[0].id);
  const [isLoading, setIsLoading] = useState(false);

  const deliveryFee = 5;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      Alert.alert('تنبيه', 'يرجى اختيار عنوان التوصيل');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const order = placeOrder({
        storeId: cart.storeId,
        storeName: cart.storeName,
        items: cart.items,
        subtotal,
        deliveryFee,
        total,
        address: selectedAddress.fullAddress,
        paymentMethod: PAYMENT_METHODS.find(p => p.id === selectedPayment)?.label,
      });
      clearCart();
      setIsLoading(false);
      navigation.replace('OrderTracking', { orderId: order.id });
    }, 1500);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>إتمام الطلب</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📍 عنوان التوصيل</Text>
          {addresses.map((addr) => (
            <TouchableOpacity
              key={addr.id}
              style={[styles.addressCard, selectedAddress?.id === addr.id && styles.addressCardSelected]}
              onPress={() => setSelectedAddress(addr)}
              activeOpacity={0.85}
            >
              <View style={styles.addressRight}>
                <View style={[
                  styles.radioOuter,
                  selectedAddress?.id === addr.id && styles.radioOuterSelected
                ]}>
                  {selectedAddress?.id === addr.id && <View style={styles.radioInner} />}
                </View>
              </View>
              <View style={styles.addressInfo}>
                <View style={styles.addressLabelRow}>
                  <Text style={styles.addressIcon}>{addr.icon}</Text>
                  <Text style={styles.addressLabel}>{addr.label}</Text>
                  {addr.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>افتراضي</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.addressFull} numberOfLines={2}>{addr.fullAddress}</Text>
              </View>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.addAddressBtn}>
            <Text style={styles.addAddressText}>+ إضافة عنوان جديد</Text>
          </TouchableOpacity>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💳 طريقة الدفع</Text>
          {PAYMENT_METHODS.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[styles.paymentCard, selectedPayment === method.id && styles.paymentCardSelected]}
              onPress={() => setSelectedPayment(method.id)}
              activeOpacity={0.85}
            >
              <View style={[
                styles.radioOuter,
                selectedPayment === method.id && styles.radioOuterSelected
              ]}>
                {selectedPayment === method.id && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.paymentIcon}>{method.icon}</Text>
              <Text style={styles.paymentLabel}>{method.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 ملخص الطلب</Text>
          <View style={styles.summaryCard}>
            {cart.items.map((item) => (
              <View key={item.productId} style={styles.itemRow}>
                <Text style={styles.itemPrice}>{(item.price * item.quantity).toFixed(1)} ر.س</Text>
                <Text style={styles.itemName} numberOfLines={1}>
                  {item.name} × {item.quantity}
                </Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.feeRow}>
              <Text style={styles.feeValue}>{deliveryFee} ر.س</Text>
              <Text style={styles.feeLabel}>رسوم التوصيل</Text>
            </View>
            <View style={[styles.feeRow, styles.totalRow]}>
              <Text style={styles.totalValue}>{total.toFixed(1)} ر.س</Text>
              <Text style={styles.totalLabel}>الإجمالي</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Place Order Button */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + SPACING.md }]}>
        <TouchableOpacity
          style={[styles.placeOrderBtn, isLoading && styles.placeOrderBtnLoading]}
          onPress={handlePlaceOrder}
          disabled={isLoading}
          activeOpacity={0.9}
        >
          <Text style={styles.placeOrderText}>
            {isLoading ? 'جاري إرسال الطلب...' : `تأكيد الطلب — ${total.toFixed(1)} ر.س`}
          </Text>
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
  backBtn: { padding: SPACING.sm, width: 40, alignItems: 'center' },
  backIcon: { fontSize: 28, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary },
  headerTitle: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary },
  section: {
    margin: SPACING.xl,
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.md,
  },
  addressCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  addressCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryBackground,
  },
  addressRight: {
    marginLeft: SPACING.md,
    paddingTop: 2,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  addressInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  addressLabelRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: SPACING.xs,
    gap: SPACING.xs,
  },
  addressIcon: { fontSize: 16 },
  addressLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  defaultBadge: {
    backgroundColor: COLORS.primaryBackground,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  defaultBadgeText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
  },
  addressFull: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    textAlign: 'right',
    lineHeight: 20,
  },
  addAddressBtn: {
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    borderStyle: 'dashed',
    marginBottom: SPACING.md,
  },
  addAddressText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.sm,
  },
  paymentCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    gap: SPACING.md,
    ...SHADOWS.small,
  },
  paymentCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryBackground,
  },
  paymentIcon: { fontSize: 22 },
  paymentLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    ...SHADOWS.small,
  },
  itemRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  itemName: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    flex: 1,
    textAlign: 'right',
    marginRight: SPACING.sm,
  },
  itemPrice: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  feeRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  feeLabel: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
  },
  feeValue: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    fontWeight: FONT_WEIGHT.medium,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
    marginTop: SPACING.sm,
    marginBottom: 0,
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
  footer: {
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
  placeOrderBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg + 2,
    alignItems: 'center',
  },
  placeOrderBtnLoading: {
    backgroundColor: COLORS.textLight,
  },
  placeOrderText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.lg,
  },
});

export default CheckoutScreen;
