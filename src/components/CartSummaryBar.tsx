/**
 * CartSummaryBar
 *
 * Persistent bar showing cart item count and subtotal.
 * Displayed at the top of the MenuScreen.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../hooks/useCart';

function formatPrice(cents: number) {
  return '$' + (cents / 100).toFixed(2);
}

interface Props {
  onPress?: () => void;
}

export default function CartSummaryBar({ onPress }: Props) {
  const { cart } = useCart();

  const totalItems = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  if (totalItems === 0) {
    return null;
  }

  return (
    <TouchableOpacity
      style={styles.bar}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Cart: ${totalItems} item${totalItems !== 1 ? 's' : ''}, ${formatPrice(cart.subtotal)}`}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{totalItems}</Text>
      </View>
      <Text style={styles.label}>View Order</Text>
      <Text style={styles.total}>{formatPrice(cart.subtotal)}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: '#2D6A4F',
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  badge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginRight: 12,
  },
  badgeText: {
    color: '#2D6A4F',
    fontSize: 13,
    fontWeight: '700',
  },
  label: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  total: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
