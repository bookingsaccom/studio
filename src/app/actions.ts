'use server';

import { suggestUpsells } from '@/ai/flows/suggest-upsells';
import type { SuggestUpsellsInput } from '@/ai/flows/suggest-upsells';
import { getMenuItems } from '@/lib/data';
import { sendTestPrint } from '@/lib/printing';
import type { Printer } from '@/lib/types';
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

export async function pingPrinter(ipAddress: string): Promise<{ success: boolean, message: string }> {
    return new Promise((resolve) => {
        const socket = new net.Socket();
        const timeout = 2000; // 2 seconds

        socket.setTimeout(timeout);

        socket.on('connect', () => {
            socket.destroy();
            resolve({ success: true, message: `Successfully connected to ${ipAddress}` });
        });

        socket.on('error', (err) => {
            socket.destroy();
            resolve({ success: false, message: `Connection failed: ${err.message}` });
        });

        socket.on('timeout', () => {
            socket.destroy();
            resolve({ success: false, message: 'Connection timed out.' });
        });

        // Standard port for receipt printers
        socket.connect(9100, ipAddress);
    });
}

export async function testNetworkPrint(printer: Printer): Promise<{ success: boolean, message: string }> {
    try {
      await sendTestPrint(printer);
      return { success: true, message: 'Test print sent successfully!' };
    } catch (error: any) {
        console.error('Test print failed:', error);
        return { success: false, message: `Test print failed: ${error.message}` };
    }
}
