import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';

const StatCard = ({ value, label, icon, color }) => (
  <View style={[styles.statCard, { borderLeftColor: color, borderLeftWidth: 4 }]}>
    <Text style={styles.statIcon}>{icon}</Text>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const StoreDashboardScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { orders, updateOrderStatus } = useApp();
  const [isStoreOpen, setIsStoreOpen] = useState(true);

  // Mock store orders (reuse app orders as store's orders)
  const newOrders = orders.filter(o => o.status === 'new');
  const activeOrders = orders.filter(o => ['accepted', 'preparing', 'ready', 'delivering'].includes(o.status));
  const completedToday = orders.filter(o => o.status === 'completed');
  const todayRevenue = completedToday.reduce((sum, o) => sum + o.total, 0);

  const handleAccept = (orderId) => updateOrderStatus(orderId, 'accepted');
  const handleReject = (orderId) => updateOrderStatus(orderId, 'cancelled');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menuBtn}
          onPress={() => navigation.navigate('StoreLogin')}
        >
          <Text style={styles.menuBtnIcon}>🚪</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.storeName}>بقالة الحي الغربي</Text>
          <View style={styles.storeStatusRow}>
            <View style={[styles.statusDot, { backgroundColor: isStoreOpen ? COLORS.statusCompleted : COLORS.red }]} />
            <Text style={styles.storeStatusText}>{isStoreOpen ? 'مفتوح' : 'مغلق'}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.toggleBtn, isStoreOpen && styles.toggleBtnOpen]}
          onPress={() => setIsStoreOpen(prev => !prev)}
        >
          <Text style={styles.toggleBtnText}>{isStoreOpen ? 'إغلاق' : 'فتح'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Stats */}
        <Text style={styles.sectionTitle}>ملخص اليوم 📊</Text>
        <View style={styles.statsGrid}>
          <StatCard value={newOrders.length} label="طلبات جديدة" icon="🆕" color={COLORS.statusNew} />
          <StatCard value={activeOrders.length} label="جارية" icon="⚡" color={COLORS.statusPreparing} />
          <StatCard value={completedToday.length} label="مكتملة" icon="✅" color={COLORS.statusCompleted} />
          <StatCard value={`${todayRevenue.toFixed(0)} ر.س`} label="الإيرادات" icon="💰" color={COLORS.orange} />
        </View>

        {/* New Orders */}
        {newOrders.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>{newOrders.length} جديد</Text>
              </View>
              <Text style={styles.sectionTitle}>طلبات جديدة 🔔</Text>
            </View>
            {newOrders.map(order => (
              <View key={order.id} style={[styles.orderCard, styles.newOrderCard]}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderTime}>الآن</Text>
                  <Text style={styles.orderId}>{order.id}</Text>
                </View>
                <Text style={styles.customerInfo}>👤 {order.address}</Text>
                <View style={styles.orderItems}>
                  {order.items.map((item, i) => (
                    <Text key={i} style={styles.orderItem}>
                      • {item.name} × {item.quantity}
                    </Text>
                  ))}
                </View>
                <View style={styles.orderTotalRow}>
                  <Text style={styles.orderTotal}>{order.total} ر.س</Text>
                  <Text style={styles.paymentMethod}>{order.paymentMethod}</Text>
                </View>
                <View style={styles.orderActions}>
                  <TouchableOpacity
                    style={styles.rejectBtn}
                    onPress={() => handleReject(order.id)}
                  >
                    <Text style={styles.rejectBtnText}>❌ رفض</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.acceptBtn}
                    onPress={() => handleAccept(order.id)}
                  >
                    <Text style={styles.acceptBtnText}>✅ قبول الطلب</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>الطلبات الجارية ⚡</Text>
            {activeOrders.map(order => (
              <TouchableOpacity
                key={order.id}
                style={styles.orderCard}
                onPress={() => navigation.navigate('StoreOrderDetail', { orderId: order.id })}
                activeOpacity={0.85}
              >
                <View style={styles.orderHeader}>
                  <OrderStatusBadge status={order.status} size="sm" />
                  <Text style={styles.orderId}>{order.id}</Text>
                </View>
                <Text style={styles.customerInfo}>
                  {order.items.length} منتجات — {order.total} ر.س
                </Text>
                <TouchableOpacity
                  style={styles.updateStatusBtn}
                  onPress={() => navigation.navigate('StoreOrderDetail', { orderId: order.id })}
                >
                  <Text style={styles.updateStatusText}>تحديث الحالة ←</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* Quick nav buttons */}
        <Text style={styles.sectionTitle}>الإدارة</Text>
        <View style={styles.navGrid}>
          {[
            { icon: '📋', label: 'جميع الطلبات', screen: 'StoreOrders' },
            { icon: '📦', label: 'المنتجات', screen: 'StoreProducts' },
            { icon: '📊', label: 'التقارير', screen: null },
            { icon: '⚙️', label: 'الإعدادات', screen: null },
          ].map((item, i) => (
            <TouchableOpacity
              key={i}
              style={styles.navCard}
              onPress={() => item.screen && navigation.navigate(item.screen)}
              activeOpacity={0.85}
            >
              <Text style={styles.navIcon}>{item.icon}</Text>
              <Text style={styles.navLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: SPACING.xxxl }} />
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
    backgroundColor: COLORS.primaryDark,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    paddingBottom: SPACING.xl,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  menuBtn: {
    padding: SPACING.sm,
  },
  menuBtnIcon: { fontSize: 22 },
  headerCenter: { flex: 1, alignItems: 'center' },
  storeName: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.white,
    marginBottom: 4,
  },
  storeStatusRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: SPACING.xs,
  },
  storeStatusText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
  },
  toggleBtn: {
    backgroundColor: COLORS.red,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  toggleBtnOpen: {
    backgroundColor: COLORS.red,
  },
  toggleBtnText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  content: {
    padding: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.md,
    marginTop: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  newBadge: {
    backgroundColor: COLORS.red,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  newBadgeText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.bold,
  },
  statsGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  statCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    width: '47%',
    alignItems: 'flex-end',
    ...SHADOWS.small,
  },
  statIcon: { fontSize: 24, marginBottom: SPACING.xs },
  statValue: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.extrabold,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  newOrderCard: {
    borderWidth: 1.5,
    borderColor: COLORS.statusNew + '60',
    backgroundColor: '#EBF5FF',
  },
  orderHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  orderId: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
  },
  orderTime: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.statusNew,
    fontWeight: FONT_WEIGHT.bold,
  },
  customerInfo: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginBottom: SPACING.sm,
  },
  orderItems: {
    marginBottom: SPACING.md,
  },
  orderItem: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: 2,
  },
  orderTotalRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  orderTotal: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.primary,
  },
  paymentMethod: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
  orderActions: {
    flexDirection: 'row-reverse',
    gap: SPACING.md,
  },
  rejectBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.red,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  rejectBtnText: {
    color: COLORS.red,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  acceptBtn: {
    flex: 2,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  acceptBtnText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.md,
  },
  updateStatusBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignSelf: 'flex-end',
    marginTop: SPACING.sm,
  },
  updateStatusText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.sm,
  },
  navGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  navCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    width: '47%',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  navIcon: { fontSize: 32, marginBottom: SPACING.sm },
  navLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
  },
});

export default StoreDashboardScreen;
