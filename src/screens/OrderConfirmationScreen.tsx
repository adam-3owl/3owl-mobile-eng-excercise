/**
 * OrderConfirmationScreen
 *
 * Shown after a successful order submission.
 * Displays order ID, estimated ready time, and item summary.
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useCart } from '../hooks/useCart';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderConfirmation'>;

function formatPrice(cents: number) {
  return '$' + (cents / 100).toFixed(2);
}

function formatTime(isoString: string) {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function OrderConfirmationScreen({ route, navigation }: Props) {
  const { order } = route.params;
  const { clearCart } = useCart();

  const handleDone = () => {
    clearCart();
    navigation.popToTop();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.iconContainer}>
        <Text style={styles.checkmark}>✓</Text>
      </View>

      <Text style={styles.title}>Order Confirmed!</Text>
      <Text style={styles.subtitle}>
        Your order will be ready around{' '}
        <Text style={styles.bold}>{formatTime(order.estimatedReadyAt)}</Text>
      </Text>

      <View style={styles.orderCard}>
        <Text style={styles.orderId}>Order #{order.id}</Text>

        {order.items.map(({ menuItem, quantity }) => (
          <View key={menuItem.id} style={styles.lineItem}>
            <Text style={styles.lineItemName}>
              {quantity}× {menuItem.name}
            </Text>
            <Text style={styles.lineItemPrice}>
              {formatPrice(menuItem.price * quantity)}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.lineItem}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatPrice(order.total)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.doneButton}
        onPress={handleDone}
        accessibilityRole="button"
        accessibilityLabel="Done, return to menu"
      >
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2D6A4F',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '700',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 32,
  },
  bold: {
    fontWeight: '700',
    color: '#1A1A1A',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  orderId: {
    fontSize: 13,
    color: '#999999',
    marginBottom: 16,
  },
  lineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  lineItemName: {
    fontSize: 14,
    color: '#1A1A1A',
    flex: 1,
  },
  lineItemPrice: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  doneButton: {
    backgroundColor: '#2D6A4F',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 48,
    width: '100%',
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
