'use server';

import { suggestUpsells } from '@/ai/flows/suggest-upsells';
import type { SuggestUpsellsInput } from '@/ai/flows/suggest-upsells';
import { getMenuItems } from '@/lib/data';

export async function getUpsellSuggestions(
  orderItems: string[]
): Promise<string[]> {
  if (orderItems.length === 0) {
    return [];
  }

  try {
    const menuItems = getMenuItems();
    const input: SuggestUpsellsInput = {
      orderItems,
      menuItems: menuItems.map(item => `${item.name}: ${item.description}`),
    };

    const result = await suggestUpsells(input);
    return result.suggestedUpsells;
  } catch (error) {
    console.error('Error getting upsell suggestions:', error);
    // In a real app, you might want to log this to a monitoring service
    return [];
  }
}
