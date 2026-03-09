/**
 * __tests__/MenuItemCard.test.tsx
 *
 * Starter test file for MenuItemCard.
 * There is one passing test to confirm your environment is working.
 *
 * Part of your exercise: add meaningful tests as part of Part 2.
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import MenuItemCard from '../src/components/MenuItemCard';
import { CartProvider } from '../src/hooks/useCart';
import { MenuItem } from '../src/types';

const mockItem: MenuItem = {
  id: 'item_001',
  name: 'Turkey Avocado',
  description: 'Roasted turkey, avocado, arugula, lemon aioli on ciabatta',
  price: 1595,
  imageUrl: 'https://example.com/image.jpg',
  category: 'cat_sandwiches',
  isAvailable: true,
  calories: 620,
  allergens: ['gluten', 'dairy'],
};

const unavailableItem: MenuItem = {
  ...mockItem,
  id: 'item_003',
  name: 'Spicy Crispy Chicken',
  isAvailable: false,
};

function renderWithCart(ui: React.ReactElement) {
  return render(<CartProvider>{ui}</CartProvider>);
}

describe('MenuItemCard', () => {
  it('renders the item name and price', () => {
    const { getByText } = renderWithCart(<MenuItemCard item={mockItem} />);
    expect(getByText('Turkey Avocado')).toBeTruthy();
    expect(getByText('$15.95')).toBeTruthy();
  });

  // TODO (Part 2): Add a test that verifies the "Add to Order" button
  // is not pressable when an item is unavailable.

  // TODO (Part 2): Add a test that verifies pressing "Add to Order"
  // on an available item adds it to the cart.

  // TODO (Part 2): Add any other tests you think are important.
});
