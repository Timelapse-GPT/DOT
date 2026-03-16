import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT, SHADOWS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

const MenuItem = ({ icon, label, value, onPress, danger }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
    <Text style={[styles.menuArrow, danger && styles.dangerText]}>‹</Text>
    <View style={styles.menuContent}>
      <Text style={[styles.menuLabel, danger && styles.dangerText]}>{label}</Text>
      {value && <Text style={styles.menuValue}>{value}</Text>}
    </View>
    <View style={styles.menuIconContainer}>
      <Text style={styles.menuIcon}>{icon}</Text>
    </View>
  </TouchableOpacity>
);

const ProfileScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { user, logout, addresses } = useApp();

  const handleLogout = () => {
    Alert.alert(
      'تسجيل الخروج',
      'هل أنت متأكد من تسجيل الخروج؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'خروج', onPress: () => { logout(); navigation.replace('Login'); }, style: 'destructive' },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>حسابي</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user.name ? user.name.charAt(0) : 'م'}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name || 'المستخدم'}</Text>
            <Text style={styles.userPhone}>+966 {user.phone}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>تعديل</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{useApp().orders.length}</Text>
            <Text style={styles.statLbl}>إجمالي الطلبات</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{addresses.length}</Text>
            <Text style={styles.statLbl}>عناويني</Text>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.menuGroup}>
          <Text style={styles.menuGroupTitle}>إعدادات الحساب</Text>
          <View style={styles.menuCard}>
            <MenuItem icon="📍" label="عناويني" value={`${addresses.length} عناوين`} onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="💳" label="وسائل الدفع" value="مدى، Apple Pay" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="🔔" label="الإشعارات" onPress={() => {}} />
          </View>
        </View>

        {/* Support */}
        <View style={styles.menuGroup}>
          <Text style={styles.menuGroupTitle}>الدعم والمساعدة</Text>
          <View style={styles.menuCard}>
            <MenuItem icon="💬" label="تواصل مع الدعم" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="❓" label="الأسئلة الشائعة" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="📜" label="الشروط والأحكام" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="🔒" label="سياسة الخصوصية" onPress={() => {}} />
          </View>
        </View>

        {/* Store Partner */}
        <TouchableOpacity
          style={styles.storePartnerBtn}
          onPress={() => navigation.navigate('StoreLogin')}
        >
          <Text style={styles.storePartnerIcon}>🏪</Text>
          <Text style={styles.storePartnerText}>لوحة تحكم البقالة / الشريك</Text>
        </TouchableOpacity>

        {/* Logout */}
        <View style={styles.menuCard}>
          <MenuItem icon="🚪" label="تسجيل الخروج" onPress={handleLogout} danger />
        </View>

        {/* App version */}
        <Text style={styles.version}>بقالة — الإصدار 1.0.0 (MVP)</Text>
        <Text style={styles.versionSub}>نسخة تجريبية • حي الملك فهد، الرياض</Text>

        <View style={{ height: SPACING.xxxl }} />
      </ScrollView>
    </View>
  );
};

const ProfileScreenWithContext = (props) => <ProfileScreen {...props} />;

// Wrap with context to use hook at top level
const WrappedProfileScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { user, logout, addresses, orders } = useApp();

  const handleLogout = () => {
    Alert.alert(
      'تسجيل الخروج',
      'هل أنت متأكد من تسجيل الخروج؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'خروج', onPress: () => { logout(); navigation.replace('Login'); }, style: 'destructive' },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>حسابي</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user.name ? user.name.charAt(0) : 'م'}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name || 'المستخدم'}</Text>
            <Text style={styles.userPhone}>+966 {user.phone}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>تعديل</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{orders.length}</Text>
            <Text style={styles.statLbl}>إجمالي الطلبات</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{addresses.length}</Text>
            <Text style={styles.statLbl}>عناويني</Text>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.menuGroup}>
          <Text style={styles.menuGroupTitle}>إعدادات الحساب</Text>
          <View style={styles.menuCard}>
            <MenuItem icon="📍" label="عناويني" value={`${addresses.length} عناوين`} onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="💳" label="وسائل الدفع" value="مدى، Apple Pay" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="🔔" label="الإشعارات" onPress={() => {}} />
          </View>
        </View>

        {/* Support */}
        <View style={styles.menuGroup}>
          <Text style={styles.menuGroupTitle}>الدعم والمساعدة</Text>
          <View style={styles.menuCard}>
            <MenuItem icon="💬" label="تواصل مع الدعم" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="❓" label="الأسئلة الشائعة" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="📜" label="الشروط والأحكام" onPress={() => {}} />
            <View style={styles.menuDivider} />
            <MenuItem icon="🔒" label="سياسة الخصوصية" onPress={() => {}} />
          </View>
        </View>

        {/* Store Partner */}
        <TouchableOpacity
          style={styles.storePartnerBtn}
          onPress={() => navigation.navigate('StoreLogin')}
        >
          <Text style={styles.storePartnerIcon}>🏪</Text>
          <Text style={styles.storePartnerText}>لوحة تحكم البقالة / الشريك</Text>
        </TouchableOpacity>

        {/* Logout */}
        <View style={styles.menuCard}>
          <MenuItem icon="🚪" label="تسجيل الخروج" onPress={handleLogout} danger />
        </View>

        <Text style={styles.version}>بقالة — الإصدار 1.0.0 (MVP)</Text>
        <Text style={styles.versionSub}>نسخة تجريبية • حي الملك فهد، الرياض</Text>

        <View style={{ height: SPACING.xxxl }} />
      </ScrollView>
    </View>
  );
};

export default WrappedProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    alignItems: 'flex-end',
  },
  headerTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
  },
  content: {
    padding: SPACING.xl,
  },
  userCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    ...SHADOWS.small,
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.lg,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
  },
  userInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  userName: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  userPhone: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
  editBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  editBtnText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
  },
  statsRow: {
    flexDirection: 'row-reverse',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statNum: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLbl: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
  },
  menuGroup: {
    marginBottom: SPACING.xl,
  },
  menuGroupTitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.semibold,
    textAlign: 'right',
    marginBottom: SPACING.sm,
    paddingRight: SPACING.xs,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.small,
    marginBottom: SPACING.xl,
  },
  menuItem: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  menuIconContainer: {
    width: 38,
    height: 38,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  menuIcon: { fontSize: 18 },
  menuContent: {
    flex: 1,
    alignItems: 'flex-end',
  },
  menuLabel: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.textPrimary,
  },
  menuValue: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  menuArrow: {
    fontSize: 22,
    color: COLORS.textLight,
    fontWeight: FONT_WEIGHT.bold,
  },
  menuDivider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginHorizontal: SPACING.xl,
  },
  dangerText: { color: COLORS.red },
  storePartnerBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBackground,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.primary + '40',
    gap: SPACING.md,
  },
  storePartnerIcon: { fontSize: 24 },
  storePartnerText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.primary,
  },
  version: {
    textAlign: 'center',
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    marginTop: SPACING.md,
  },
  versionSub: {
    textAlign: 'center',
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    marginTop: 4,
  },
});
