import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';

const StoreLoginScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (phone && password) {
      navigation.replace('StoreDashboard');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <Text style={styles.logoIcon}>🏪</Text>
              <Text style={styles.logoText}>لوحة البقالة</Text>
              <Text style={styles.logoSub}>بوابة شركاء بقالة</Text>
            </View>
          </View>

          <View style={[styles.form, { paddingBottom: insets.bottom + SPACING.xl }]}>
            <Text style={styles.formTitle}>تسجيل دخول الشريك</Text>
            <Text style={styles.formSubtitle}>أدخل بيانات حساب البقالة للدخول للوحة التحكم</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>رقم الجوال</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.inputPrefix}>+966</Text>
                <View style={styles.inputDivider} />
                <TextInput
                  style={styles.input}
                  placeholder="5xxxxxxxx"
                  placeholderTextColor={COLORS.textLight}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  textAlign="right"
                  maxLength={10}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>كلمة المرور</Text>
              <TextInput
                style={styles.passwordInput}
                placeholder="أدخل كلمة المرور"
                placeholderTextColor={COLORS.textLight}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                textAlign="right"
              />
            </View>

            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>نسيت كلمة المرور؟</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.loginBtn, (!phone || !password) && styles.loginBtnDisabled]}
              onPress={handleLogin}
              disabled={!phone || !password}
              activeOpacity={0.9}
            >
              <Text style={styles.loginBtnText}>دخول للوحة التحكم</Text>
            </TouchableOpacity>

            {/* Demo hint */}
            <View style={styles.demoCard}>
              <Text style={styles.demoTitle}>للتجربة</Text>
              <Text style={styles.demoHint}>أدخل أي رقم وكلمة مرور</Text>
            </View>

            <TouchableOpacity style={styles.customerBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.customerBtnText}>← العودة لتطبيق العميل</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    backgroundColor: COLORS.primaryDark,
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    position: 'relative',
  },
  backBtn: {
    position: 'absolute',
    right: SPACING.xl,
    top: SPACING.xl,
    padding: SPACING.sm,
  },
  backIcon: {
    fontSize: 28,
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoIcon: { fontSize: 52, marginBottom: SPACING.sm },
  logoText: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.white,
    marginBottom: 4,
  },
  logoSub: {
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.75)',
  },
  form: {
    padding: SPACING.xl,
    flex: 1,
  },
  formTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  formSubtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginBottom: SPACING.xl,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  inputLabel: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  inputContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
  },
  inputPrefix: {
    paddingHorizontal: SPACING.lg,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.md,
  },
  inputDivider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
  },
  input: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
  },
  passwordInput: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: SPACING.xl,
  },
  forgotText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
  },
  loginBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg + 2,
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  loginBtnDisabled: {
    backgroundColor: COLORS.backgroundSecondary,
  },
  loginBtnText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.lg,
  },
  demoCard: {
    backgroundColor: COLORS.primaryBackground,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
  },
  demoTitle: {
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    marginBottom: 4,
  },
  demoHint: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZE.sm,
  },
  customerBtn: {
    alignItems: 'center',
    padding: SPACING.md,
  },
  customerBtnText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
  },
});

export default StoreLoginScreen;
