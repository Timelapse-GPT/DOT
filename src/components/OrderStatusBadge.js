import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ORDER_STATUSES } from '../data/mockData';
import { SPACING, RADIUS, FONT_SIZE, FONT_WEIGHT } from '../constants/theme';

const OrderStatusBadge = ({ status, size = 'md' }) => {
  const info = ORDER_STATUSES[status] || ORDER_STATUSES.new;
  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, { backgroundColor: info.color + '20', borderColor: info.color + '40' }, isSmall && styles.small]}>
      <Text style={[styles.icon, isSmall && styles.smallIcon]}>{info.icon}</Text>
      <Text style={[styles.label, { color: info.color }, isSmall && styles.smallLabel]}>
        {info.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  icon: {
    fontSize: 14,
    marginLeft: SPACING.xs,
  },
  smallIcon: {
    fontSize: 11,
  },
  label: {
    fontWeight: FONT_WEIGHT.semibold,
    fontSize: FONT_SIZE.sm,
  },
  smallLabel: {
    fontSize: FONT_SIZE.xs,
  },
});

export default OrderStatusBadge;
