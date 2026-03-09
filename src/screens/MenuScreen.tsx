/**
 * MenuScreen
 *
 * Main menu browsing screen. Fetches menu from the mock API
 * and renders items grouped by category.
 *
 * NOTE FOR REVIEWER: This screen has a few issues.
 * Please note anything you'd change in Part 1.
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SectionList,
} from 'react-native';
import { fetchMenu } from '../api/menu';
import { Menu, MenuCategory, MenuItem } from '../types';
import MenuItemCard from '../components/MenuItemCard';
import CartSummaryBar from '../components/CartSummaryBar';

const RESTAURANT_ID = 'rest_001';

export default function MenuScreen() {
  const [menu, setMenu] = useState<Menu | null>(null);
  const [loading, setLoading] = useState(false);
  // INTENTIONAL ISSUE #1: error state is never shown to the user.
  // The component sets it but renders nothing when an error occurs.
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchMenu(RESTAURANT_ID)
      .then(response => {
        if (response.success) {
          setMenu(response.data);
        } else {
          setError(response.error || 'Failed to load menu');
        }
      })
      // INTENTIONAL ISSUE #2: catch only sets error but does not
      // set loading to false — spinner runs forever on network error.
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2D6A4F" />
      </View>
    );
  }

  // INTENTIONAL ISSUE #1 (continued): error state is set but
  // never rendered — user sees a blank screen instead of an error message.
  if (!menu) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No menu available.</Text>
      </View>
    );
  }

  const sections = menu.categories.map((cat: MenuCategory) => ({
    title: cat.name,
    data: cat.items,
  }));

  return (
    <View style={styles.container}>
      <CartSummaryBar />

      {/* INTENTIONAL ISSUE #3: SectionList is missing keyExtractor.
          React Native will warn and fall back to array index keys,
          which causes subtle bugs when list data changes. */}
      <SectionList
        sections={sections}
        renderItem={({ item }: { item: MenuItem }) => (
          // INTENTIONAL ISSUE #4: MenuItemCard is wrapped in an
          // anonymous arrow function here, causing it to re-render
          // on every parent render even when item data hasn't changed.
          // Should use useCallback or extract to a stable renderItem ref.
          <MenuItemCard item={item} />
        )}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F5F0',
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 10,
    backgroundColor: '#F7F5F0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  listContent: {
    paddingBottom: 32,
  },
});
