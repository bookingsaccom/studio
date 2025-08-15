'use server';

import { suggestUpsells } from '@/ai/flows/suggest-upsells';
import type { SuggestUpsellsInput } from '@/ai/flows/suggest-upsells';
import { getMenuItems } from '@/lib/data';
import net from 'net';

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

export async function pingPrinter(ipAddress: string): Promise<{ success: boolean; message: string }> {
  if (!ipAddress) {
    return { success: false, message: 'IP address is required.' };
  }

  return new Promise((resolve) => {
    const socket = new net.Socket();
    const port = 9100; // Standard port for raw printing
    const timeout = 2000; // 2 seconds

    socket.setTimeout(timeout);

    socket.on('connect', () => {
      socket.destroy();
      resolve({ success: true, message: `Successfully connected to ${ipAddress} on port ${port}.` });
    });

    socket.on('error', (err) => {
      socket.destroy();
      resolve({ success: false, message: `Failed to connect to ${ipAddress}: ${err.message}.` });
    });

    socket.on('timeout', () => {
      socket.destroy();
      resolve({ success: false, message: `Connection to ${ipAddress} timed out.` });
    });

    socket.connect(port, ipAddress);
  });
}
