/**
 * Mock API — simulates an Olo-like ordering API.
 * Responses are hardcoded with realistic latency simulation.
 *
 * NOTE FOR REVIEWER: This file has been intentionally written
 * to reflect patterns we've seen in the current codebase.
 * Please review and note anything you'd change in Part 1.
 */

import { Menu, Order, CartItem, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ─── Mock Data ─────────────────────────────────────────────────────────────────

const MOCK_MENU: Menu = {
  restaurantId: 'rest_001',
  restaurantName: 'The Farmhouse Kitchen',
  categories: [
    {
      id: 'cat_sandwiches',
      name: 'Sandwiches',
      items: [
        {
          id: 'item_001',
          name: 'Turkey Avocado',
          description: 'Roasted turkey, avocado, arugula, lemon aioli on ciabatta',
          price: 1595,
          imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400',
          category: 'cat_sandwiches',
          isAvailable: true,
          calories: 620,
          allergens: ['gluten', 'dairy'],
        },
        {
          id: 'item_002',
          name: 'Caprese Melt',
          description: 'Fresh mozzarella, heirloom tomato, basil pesto, balsamic glaze',
          price: 1450,
          imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400',
          category: 'cat_sandwiches',
          isAvailable: true,
          calories: 540,
          allergens: ['gluten', 'dairy'],
        },
        {
          id: 'item_003',
          name: 'Spicy Crispy Chicken',
          description: 'Buttermilk fried chicken, pickled jalapeños, honey mustard slaw',
          price: 1695,
          imageUrl: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400',
          category: 'cat_sandwiches',
          isAvailable: false, // OUT OF STOCK — candidates must handle this
          calories: 780,
          allergens: ['gluten', 'dairy', 'eggs'],
        },
      ],
    },
    {
      id: 'cat_salads',
      name: 'Salads',
      items: [
        {
          id: 'item_004',
          name: 'Harvest Grain Bowl',
          description: 'Farro, roasted squash, dried cranberry, pepitas, apple cider vinaigrette',
          price: 1395,
          imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
          category: 'cat_salads',
          isAvailable: true,
          calories: 480,
          allergens: ['gluten', 'tree nuts'],
        },
        {
          id: 'item_005',
          name: 'Caesar Salad',
          description: 'Romaine, parmesan crisp, house croutons, classic caesar dressing',
          price: 1295,
          imageUrl: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=400',
          category: 'cat_salads',
          isAvailable: true,
          calories: 410,
          allergens: ['gluten', 'dairy', 'eggs', 'fish'],
        },
      ],
    },
    {
      id: 'cat_drinks',
      name: 'Drinks',
      items: [
        {
          id: 'item_006',
          name: 'House Lemonade',
          description: 'Fresh squeezed, lightly sweetened',
          price: 450,
          imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400',
          category: 'cat_drinks',
          isAvailable: true,
          calories: 120,
          allergens: [],
        },
        {
          id: 'item_007',
          name: 'Cold Brew',
          description: 'Smooth 24-hour cold brew concentrate over ice',
          price: 550,
          imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
          category: 'cat_drinks',
          isAvailable: true,
          calories: 15,
          allergens: [],
        },
      ],
    },
  ],
};

// ─── API Functions ─────────────────────────────────────────────────────────────

export async function fetchMenu(restaurantId: string): Promise<ApiResponse<Menu>> {
  await delay(800);

  if (!restaurantId) {
    return { success: false, data: null as any, error: 'restaurantId is required' };
  }

  return {
    success: true,
    data: MOCK_MENU,
  };
}

export async function submitOrder(
  items: CartItem[],
  restaurantId: string,
): Promise<ApiResponse<Order>> {
  await delay(1200);

  if (items.length === 0) {
    return { success: false, data: null as any, error: 'Cannot submit an empty order' };
  }

  const total = items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  const order: Order = {
    id: `ord_${Math.random().toString(36).substring(2, 10)}`,
    items,
    total,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    estimatedReadyAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  };

  return { success: true, data: order };
}
