import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, StatusBar
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS from '../../constants/colors';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

const LoginScreen = ({ navigation }) => {
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const insets = useSafeAreaInsets();
  const { login } = useApp();

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 4) {
      login(phone);
      navigation.replace('MainTabs');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.logoText}>بقالة</Text>
            <Text style={styles.headerSub}>طلبك من الحي</Text>
          </View>

          {/* Form */}
          <View style={[styles.formContainer, { paddingBottom: insets.bottom + SPACING.xl }]}>
            {step === 'phone' ? (
              <>
                <Text style={styles.formTitle}>أهلًا بك 👋</Text>
                <Text style={styles.formSubtitle}>أدخل رقم جوالك للمتابعة</Text>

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
                    maxLength={10}
                    textAlign="right"
                    returnKeyType="done"
                  />
                </View>

                <TouchableOpacity
                  style={[styles.button, phone.length < 10 && styles.buttonDisabled]}
                  onPress={handleSendOTP}
                  disabled={phone.length < 10}
                  activeOpacity={0.9}
                >
                  <Text style={styles.buttonText}>إرسال رمز التحقق</Text>
                </TouchableOpacity>

                <Text style={styles.note}>
                  سيتم إرسال رمز تحقق عبر الرسائل القصيرة
                </Text>

                {/* Store Partner CTA */}
                <TouchableOpacity
                  style={styles.storePartnerBtn}
                  onPress={() => navigation.navigate('StoreLogin')}
                >
                  <Text style={styles.storePartnerText}>
                    🏪 دخول لوحة البقالة / شريك
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity
                  style={styles.backBtn}
                  onPress={() => setStep('phone')}
                >
                  <Text style={styles.backBtnText}>‹ تعديل الرقم</Text>
                </TouchableOpacity>

                <Text style={styles.formTitle}>رمز التحقق 📲</Text>
                <Text style={styles.formSubtitle}>
                  أدخل الرمز المُرسل إلى{'\n'}
                  <Text style={styles.phoneDisplay}>+966 {phone}</Text>
                </Text>

                <View style={styles.otpContainer}>
                  {[0, 1, 2, 3].map((i) => (
                    <View
                      key={i}
                      style={[styles.otpBox, otp.length > i && styles.otpBoxFilled]}
                    >
                      <Text style={styles.otpText}>{otp[i] || ''}</Text>
                    </View>
                  ))}
                  <TextInput
                    style={styles.hiddenInput}
                    keyboardType="number-pad"
                    maxLength={4}
                    value={otp}
                    onChangeText={setOtp}
                    autoFocus
                  />
                </View>

                {/* Demo hint */}
                <Text style={styles.demoHint}>للتجربة: أدخل أي 4 أرقام</Text>

                <TouchableOpacity
                  style={[styles.button, otp.length < 4 && styles.buttonDisabled]}
                  onPress={handleVerifyOTP}
                  disabled={otp.length < 4}
                  activeOpacity={0.9}
                >
                  <Text style={styles.buttonText}>تأكيد</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.resendBtn}>
                  <Text style={styles.resendText}>لم يصلني الرمز؟ إعادة الإرسال</Text>
                </TouchableOpacity>
              </>
            )}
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
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logoText: {
    fontSize: FONT_SIZE.display,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  headerSub: {
    fontSize: FONT_SIZE.md,
    color: 'rgba(255,255,255,0.8)',
  },
  formContainer: {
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
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginBottom: SPACING.xl,
    lineHeight: 22,
  },
  phoneDisplay: {
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primary,
  },
  inputContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.xl,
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
    fontSize: FONT_SIZE.lg,
    color: COLORS.textPrimary,
    fontWeight: FONT_WEIGHT.medium,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg + 2,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  buttonDisabled: {
    backgroundColor: COLORS.backgroundSecondary,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.lg,
  },
  note: {
    textAlign: 'center',
    color: COLORS.textLight,
    fontSize: FONT_SIZE.sm,
  },
  storePartnerBtn: {
    marginTop: SPACING.xxxl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
  },
  storePartnerText: {
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.sm,
  },
  backBtn: {
    marginTop: SPACING.xl,
    alignSelf: 'flex-end',
  },
  backBtnText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
    fontSize: FONT_SIZE.md,
  },
  otpContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
    gap: SPACING.md,
    position: 'relative',
  },
  otpBox: {
    width: 60,
    height: 60,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  otpBoxFilled: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryBackground,
  },
  otpText: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primary,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: '100%',
    height: '100%',
  },
  demoHint: {
    textAlign: 'center',
    color: COLORS.textLight,
    fontSize: FONT_SIZE.xs,
    marginBottom: SPACING.xl,
  },
  resendBtn: {
    alignItems: 'center',
    padding: SPACING.md,
  },
  resendText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
  },
});

export default LoginScreen;
