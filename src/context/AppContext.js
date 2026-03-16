import React, { createContext, useContext, useState } from 'react';
import { MOCK_ADDRESSES, MOCK_ORDERS } from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 'u1',
    name: 'محمد العتيبي',
    phone: '0501234567',
    isLoggedIn: false,
  });
  const [addresses, setAddresses] = useState(MOCK_ADDRESSES);
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [selectedAddress, setSelectedAddress] = useState(MOCK_ADDRESSES[0]);
  const [location, setLocation] = useState({
    city: 'الرياض',
    district: 'حي الملك فهد',
    coords: { latitude: 24.7136, longitude: 46.6753 },
  });
  const [appMode, setAppMode] = useState('customer'); // 'customer' | 'store'

  const login = (phone) => {
    setUser(prev => ({ ...prev, phone, isLoggedIn: true }));
  };

  const logout = () => {
    setUser(prev => ({ ...prev, isLoggedIn: false }));
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      ...orderData,
      status: 'new',
      createdAt: new Date().toISOString(),
      estimatedDelivery: '15-20 دقيقة',
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status } : o))
    );
  };

  return (
    <AppContext.Provider
      value={{
        user, login, logout,
        addresses, selectedAddress, setSelectedAddress,
        orders, placeOrder, updateOrderStatus,
        location, setLocation,
        appMode, setAppMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
