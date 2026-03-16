import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { ORDER_STATUSES } from '../../data/mockData';
import OrderStatusBadge from '../../components/OrderStatusBadge';

const STATUS_FLOW = ['new', 'accepted', 'preparing', 'ready', 'delivering', 'completed'];

const StoreOrderDetailScreen = ({ route, navigation }) => {
  const { orderId } = route.params;
  const insets = useSafeAreaInsets();
  const { orders, updateOrderStatus } = useApp();
  const order = orders.find(o => o.id === orderId);

  if (!order) return null;

  const currentIdx = STATUS_FLOW.indexOf(order.status);
  const nextStatus = STATUS_FLOW[currentIdx + 1];

  const getNextStatusLabel = () => {
    if (!nextStatus) return null;
    return ORDER_STATUSES[nextStatus]?.label;
  };

  const handleAdvance = () => {
    if (nextStatus) {
      updateOrderStatus(orderId, nextStatus);
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'إلغاء الطلب',
      'هل أنت متأكد من إلغاء هذا الطلب؟',
      [
        { text: 'لا', style: 'cancel' },
        {
          text: 'نعم، إلغاء',
          onPress: () => { updateOrderStatus(orderId, 'cancelled'); navigation.goBack(); },
          style: 'destructive'
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>تفاصيل الطلب</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Order ID & Status */}
        <View style={styles.topCard}>
          <View style={styles.topCardRow}>
            <OrderStatusBadge status={order.status} />
            <Text style={styles.orderId}>{order.id}</Text>
          </View>
          <Text style={styles.orderTime}>
            {new Date(order.createdAt).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>

        {/* Customer & Address */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoValue}>{order.address}</Text>
            <Text style={styles.infoLabel}>📍 عنوان التوصيل</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoValue}>{order.paymentMethod}</Text>
            <Text style={styles.infoLabel}>💳 طريقة الدفع</Text>
          </View>
        </View>

        {/* Order Items */}
        <View style={styles.itemsCard}>
          <Text style={styles.cardTitle}>🛒 المنتجات ({order.items.length})</Text>
          {order.items.map((item, idx) => (
            <View key={idx} style={styles.itemRow}>
              <Text style={styles.itemTotal}>{(item.price * item.quantity).toFixed(1)} ر.س</Text>
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemQty}>الكمية: {item.quantity}</Text>
              </View>
            </View>
          ))}
          <View style={styles.totalSection}>
            <View style={styles.totalRow}>
              <Text style={styles.totalValue}>{order.subtotal.toFixed(1)} ر.س</Text>
              <Text style={styles.totalLabel}>المجموع الفرعي</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalValue}>{order.deliveryFee} ر.س</Text>
              <Text style={styles.totalLabel}>رسوم التوصيل</Text>
            </View>
            <View style={[styles.totalRow, styles.grandTotal]}>
              <Text style={styles.grandValue}>{order.total} ر.س</Text>
              <Text style={styles.grandLabel}>الإجمالي</Text>
            </View>
          </View>
        </View>

        {/* Status Flow */}
        <View style={styles.statusFlowCard}>
          <Text style={styles.cardTitle}>📊 مسار الطلب</Text>
          {STATUS_FLOW.filter(s => s !== 'cancelled').map((s, i) => {
            const isDone = i <= currentIdx;
            const info = ORDER_STATUSES[s];
            return (
              <View key={s} style={styles.flowItem}>
                <Text style={[styles.flowIcon, isDone && styles.flowIconDone]}>{info.icon}</Text>
                <Text style={[styles.flowLabel, isDone && styles.flowLabelDone]}>{info.label}</Text>
                {isDone && <Text style={styles.flowCheck}>✓</Text>}
              </View>
            );
          })}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Action Buttons */}
      {order.status !== 'completed' && order.status !== 'cancelled' && (
        <View style={[styles.footer, { paddingBottom: insets.bottom + SPACING.md }]}>
          {order.status !== 'delivering' && (
            <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
              <Text style={styles.cancelBtnText}>❌ إلغاء</Text>
            </TouchableOpacity>
          )}
          {nextStatus && (
            <TouchableOpacity style={styles.advanceBtn} onPress={handleAdvance}>
              <Text style={styles.advanceBtnText}>
                {ORDER_STATUSES[nextStatus]?.icon} تحديث إلى: {getNextStatusLabel()}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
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
  content: { padding: SPACING.xl },
  topCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  topCardRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  orderId: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, fontWeight: FONT_WEIGHT.medium },
  orderTime: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, textAlign: 'right' },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: SPACING.sm,
  },
  infoLabel: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  infoValue: { fontSize: FONT_SIZE.sm, color: COLORS.textPrimary, fontWeight: FONT_WEIGHT.medium, textAlign: 'left', flex: 1, marginRight: SPACING.lg },
  infoDivider: { height: 1, backgroundColor: COLORS.borderLight },
  itemsCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  cardTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.lg,
  },
  itemRow: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  itemDetails: { flex: 1, alignItems: 'flex-end', marginLeft: SPACING.md },
  itemName: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.semibold, color: COLORS.textPrimary, textAlign: 'right' },
  itemQty: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  itemTotal: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, color: COLORS.primary },
  totalSection: { marginTop: SPACING.md },
  totalRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', marginBottom: SPACING.sm },
  totalLabel: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary },
  totalValue: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: COLORS.textPrimary },
  grandTotal: { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: SPACING.md },
  grandLabel: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary },
  grandValue: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.extrabold, color: COLORS.primary },
  statusFlowCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    ...SHADOWS.small,
  },
  flowItem: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  flowIcon: { fontSize: 18, marginLeft: SPACING.md, opacity: 0.4 },
  flowIconDone: { opacity: 1 },
  flowLabel: { flex: 1, fontSize: FONT_SIZE.md, color: COLORS.textLight, textAlign: 'right' },
  flowLabelDone: { color: COLORS.textPrimary, fontWeight: FONT_WEIGHT.medium },
  flowCheck: { fontSize: 16, color: COLORS.primary, fontWeight: FONT_WEIGHT.bold },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    padding: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    flexDirection: 'row-reverse',
    gap: SPACING.md,
    ...SHADOWS.medium,
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.red,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  cancelBtnText: { color: COLORS.red, fontWeight: FONT_WEIGHT.bold, fontSize: FONT_SIZE.sm },
  advanceBtn: {
    flex: 2,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  advanceBtnText: { color: COLORS.white, fontWeight: FONT_WEIGHT.bold, fontSize: FONT_SIZE.sm },
});

export default StoreOrderDetailScreen;
