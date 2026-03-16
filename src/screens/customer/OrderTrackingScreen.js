import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { ORDER_STATUSES } from '../../data/mockData';

const STATUS_FLOW = ['new', 'accepted', 'preparing', 'ready', 'delivering', 'completed'];

const STEPS = [
  { key: 'new', label: 'تم استلام الطلب', icon: '📋', desc: 'طلبك وصل للبقالة' },
  { key: 'accepted', label: 'تم القبول', icon: '✅', desc: 'البقالة قبلت طلبك' },
  { key: 'preparing', label: 'جاري التجهيز', icon: '📦', desc: 'يتم تجهيز منتجاتك' },
  { key: 'ready', label: 'جاهز للتوصيل', icon: '🏪', desc: 'طلبك جاهز ويستنى المندوب' },
  { key: 'delivering', label: 'في الطريق إليك', icon: '🛵', desc: 'المندوب في طريقه' },
  { key: 'completed', label: 'تم التسليم', icon: '🎉', desc: 'استلمت طلبك بنجاح' },
];

const OrderTrackingScreen = ({ route, navigation }) => {
  const { orderId } = route.params;
  const insets = useSafeAreaInsets();
  const { orders, updateOrderStatus } = useApp();
  const order = orders.find(o => o.id === orderId);

  // Auto-advance status for demo
  useEffect(() => {
    if (!order || order.status === 'completed' || order.status === 'cancelled') return;
    const currentIdx = STATUS_FLOW.indexOf(order.status);
    if (currentIdx < STATUS_FLOW.length - 1) {
      const timer = setTimeout(() => {
        updateOrderStatus(orderId, STATUS_FLOW[currentIdx + 1]);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [order?.status]);

  if (!order) return null;

  const currentStatusIdx = STATUS_FLOW.indexOf(order.status);
  const currentStatusInfo = ORDER_STATUSES[order.status];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: currentStatusInfo?.color || COLORS.primary }]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('MainTabs')}
          style={styles.homeBtn}
        >
          <Text style={styles.homeBtnText}>🏠</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.statusIcon}>{currentStatusInfo?.icon}</Text>
          <Text style={styles.statusLabel}>{currentStatusInfo?.label}</Text>
          <Text style={styles.orderId}>طلب رقم: {order.id}</Text>
          {order.estimatedDelivery && order.status !== 'completed' && (
            <View style={styles.etaBadge}>
              <Text style={styles.etaText}>⏱️ الوصول خلال: {order.estimatedDelivery}</Text>
            </View>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Status Steps */}
        <View style={styles.stepsContainer}>
          {STEPS.map((step, index) => {
            const isDone = index <= currentStatusIdx;
            const isActive = step.key === order.status;
            return (
              <View key={step.key} style={styles.stepRow}>
                {/* Line */}
                {index < STEPS.length - 1 && (
                  <View style={[styles.stepLine, isDone && styles.stepLineDone]} />
                )}
                {/* Dot */}
                <View style={[
                  styles.stepDot,
                  isDone && styles.stepDotDone,
                  isActive && styles.stepDotActive,
                ]}>
                  {isDone && <Text style={styles.stepDotIcon}>{step.icon}</Text>}
                </View>
                {/* Content */}
                <View style={styles.stepContent}>
                  <Text style={[styles.stepLabel, isDone && styles.stepLabelDone]}>
                    {step.label}
                  </Text>
                  {isActive && (
                    <Text style={styles.stepDesc}>{step.desc}</Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        {/* Store Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoCardTitle}>🏪 البقالة</Text>
          <Text style={styles.infoCardValue}>{order.storeName}</Text>
        </View>

        {/* Address */}
        <View style={styles.infoCard}>
          <Text style={styles.infoCardTitle}>📍 عنوان التوصيل</Text>
          <Text style={styles.infoCardValue}>{order.address}</Text>
        </View>

        {/* Order Items */}
        <View style={styles.itemsCard}>
          <Text style={styles.itemsTitle}>🛒 المنتجات</Text>
          {order.items.map((item, idx) => (
            <View key={idx} style={styles.itemRow}>
              <Text style={styles.itemPrice}>{(item.price * item.quantity).toFixed(1)} ر.س</Text>
              <Text style={styles.itemName}>{item.name} × {item.quantity}</Text>
            </View>
          ))}
          <View style={styles.itemDivider} />
          <View style={styles.itemRow}>
            <Text style={styles.totalValue}>{order.total} ر.س</Text>
            <Text style={styles.totalLabel}>الإجمالي</Text>
          </View>
        </View>

        {/* Completed actions */}
        {order.status === 'completed' && (
          <View style={styles.completedActions}>
            <TouchableOpacity style={styles.rateBtn}>
              <Text style={styles.rateBtnText}>⭐ تقييم الطلب</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.reorderBtn}
              onPress={() => navigation.navigate('Store', { storeId: order.storeId })}
            >
              <Text style={styles.reorderBtnText}>🔄 إعادة الطلب</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 40 }} />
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
    padding: SPACING.xl,
    paddingBottom: SPACING.xxl,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    alignItems: 'center',
    position: 'relative',
  },
  homeBtn: {
    position: 'absolute',
    top: SPACING.lg,
    right: SPACING.xl,
    padding: SPACING.sm,
  },
  homeBtnText: { fontSize: 22 },
  headerContent: { alignItems: 'center' },
  statusIcon: { fontSize: 52, marginBottom: SPACING.sm },
  statusLabel: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  orderId: {
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: SPACING.md,
  },
  etaBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
  },
  etaText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.semibold,
    fontSize: FONT_SIZE.sm,
  },
  stepsContainer: {
    backgroundColor: COLORS.white,
    margin: SPACING.xl,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    ...SHADOWS.small,
  },
  stepRow: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    marginBottom: SPACING.xl,
    position: 'relative',
  },
  stepLine: {
    position: 'absolute',
    right: 19,
    top: 36,
    width: 2,
    bottom: -SPACING.xl,
    backgroundColor: COLORS.border,
    zIndex: 0,
  },
  stepLineDone: {
    backgroundColor: COLORS.primary,
  },
  stepDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.backgroundSecondary,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.lg,
    zIndex: 1,
  },
  stepDotDone: {
    backgroundColor: COLORS.primaryBackground,
    borderColor: COLORS.primary,
  },
  stepDotActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    ...SHADOWS.small,
  },
  stepDotIcon: { fontSize: 18 },
  stepContent: {
    flex: 1,
    paddingTop: SPACING.sm,
  },
  stepLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textLight,
    textAlign: 'right',
  },
  stepLabelDone: {
    color: COLORS.textPrimary,
    fontWeight: FONT_WEIGHT.semibold,
  },
  stepDesc: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
    textAlign: 'right',
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.xl,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
    alignItems: 'flex-end',
  },
  infoCardTitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  infoCardValue: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    lineHeight: 22,
  },
  itemsCard: {
    backgroundColor: COLORS.white,
    margin: SPACING.xl,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    ...SHADOWS.small,
  },
  itemsTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.lg,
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
  },
  itemPrice: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textPrimary,
  },
  itemDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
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
  completedActions: {
    flexDirection: 'row-reverse',
    paddingHorizontal: SPACING.xl,
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  rateBtn: {
    flex: 1,
    backgroundColor: COLORS.orange,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  rateBtnText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  reorderBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  reorderBtnText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
});

export default OrderTrackingScreen;
