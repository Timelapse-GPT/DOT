import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import { FONT_SIZE, FONT_WEIGHT } from '../constants/theme';

// Customer Screens
import SplashScreen from '../screens/customer/SplashScreen';
import OnboardingScreen from '../screens/customer/OnboardingScreen';
import LoginScreen from '../screens/customer/LoginScreen';
import HomeScreen from '../screens/customer/HomeScreen';
import StoresListScreen from '../screens/customer/StoresListScreen';
import StoreScreen from '../screens/customer/StoreScreen';
import CartScreen from '../screens/customer/CartScreen';
import CheckoutScreen from '../screens/customer/CheckoutScreen';
import OrderTrackingScreen from '../screens/customer/OrderTrackingScreen';
import OrdersScreen from '../screens/customer/OrdersScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';

// Store Screens
import StoreLoginScreen from '../screens/store/StoreLoginScreen';
import StoreDashboardScreen from '../screens/store/StoreDashboardScreen';
import StoreOrdersScreen from '../screens/store/StoreOrdersScreen';
import StoreOrderDetailScreen from '../screens/store/StoreOrderDetailScreen';
import StoreProductsScreen from '../screens/store/StoreProductsScreen';

import { useCart } from '../context/CartContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ icon, label, focused, badgeCount }) => (
  <View style={tabStyles.iconContainer}>
    <Text style={[tabStyles.icon, focused && tabStyles.iconFocused]}>{icon}</Text>
    <Text style={[tabStyles.label, focused && tabStyles.labelFocused]}>{label}</Text>
    {badgeCount > 0 && (
      <View style={tabStyles.badge}>
        <Text style={tabStyles.badgeText}>{badgeCount}</Text>
      </View>
    )}
  </View>
);

const MainTabs = () => {
  const { totalItems } = useCart();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: tabStyles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🏠" label="الرئيسية" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="StoresList"
        component={StoresListScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🏪" label="البقالات" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🛒" label="سلتي" focused={focused} badgeCount={totalItems} />
          ),
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📋" label="طلباتي" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="👤" label="حسابي" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const CustomerNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="Store" component={StoreScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
      {/* Store Panel Screens */}
      <Stack.Screen name="StoreLogin" component={StoreLoginScreen} />
      <Stack.Screen name="StoreDashboard" component={StoreDashboardScreen} />
      <Stack.Screen name="StoreOrders" component={StoreOrdersScreen} />
      <Stack.Screen name="StoreOrderDetail" component={StoreOrderDetailScreen} />
      <Stack.Screen name="StoreProducts" component={StoreProductsScreen} />
    </Stack.Navigator>
  );
};

const tabStyles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    height: 70,
    paddingBottom: 0,
    paddingTop: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    position: 'relative',
  },
  icon: {
    fontSize: 22,
    marginBottom: 2,
    opacity: 0.5,
  },
  iconFocused: {
    opacity: 1,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHT.medium,
  },
  labelFocused: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.bold,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: -2,
    backgroundColor: COLORS.badge,
    borderRadius: 999,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: FONT_WEIGHT.extrabold,
  },
});

export default CustomerNavigator;
