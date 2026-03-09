/**
 * MenuItemCard
 *
 * Displays a single menu item. Used inside the MenuScreen FlatList.
 *
 * NOTE FOR REVIEWER: This component was written by a contractor.
 * Please review and note anything you'd change in Part 1.
 */

import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MenuItem } from '../types';
import { useCart } from '../hooks/useCart';

interface Props {
  item: MenuItem;
}

// ─── Helper ────────────────────────────────────────────────────────────────────

// INTENTIONAL ISSUE #1: This format function is defined inside the
// module but not exported or tested. Should live in a shared utils file.
function formatPrice(cents: number) {
  return '$' + (cents / 100).toFixed(2);
}

// ─── Component ─────────────────────────────────────────────────────────────────

export default function MenuItemCard({ item }: Props) {
  const { addItem } = useCart();

  // INTENTIONAL ISSUE #2: Inline style object is recreated on every render.
  // Should be moved into StyleSheet.create() below.
  const unavailableOverlay = {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 12,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.imageUrl }}
        // INTENTIONAL ISSUE #3: No loading state, no error fallback image.
        // If imageUrl is broken, the component renders nothing in that space.
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
          <Text style={styles.calories}>{item.calories} cal</Text>
        </View>

        {/* TASK FOR CANDIDATE: The Add button below does not yet handle
            the quantity selector. See Part 2 of the exercise. */}
        <TouchableOpacity
          style={[styles.addButton, !item.isAvailable && styles.addButtonDisabled]}
          onPress={() => addItem(item)}
          // INTENTIONAL ISSUE #4: Button is visually disabled when item is
          // unavailable but is NOT functionally disabled — onPress still fires.
          // Also missing accessibility label.
        >
          <Text style={styles.addButtonText}>
            {item.isAvailable ? 'Add to Order' : 'Unavailable'}
          </Text>
        </TouchableOpacity>
      </View>

      {!item.isAvailable && <View style={unavailableOverlay} />}
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 160,
  },
  content: {
    padding: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  calories: {
    fontSize: 12,
    color: '#999999',
  },
  addButton: {
    backgroundColor: '#2D6A4F',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
