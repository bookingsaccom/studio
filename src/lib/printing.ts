
'use server';

import type { Printer } from './types';
import net from 'net';
import escpos from 'escpos';

escpos.Network = require('escpos-network');

export async function sendTestPrint(printerConfig: Printer): Promise<void> {
    if (printerConfig.connectionType !== 'network' || !printerConfig.ipAddress) {
        throw new Error('Invalid printer configuration for network printing.');
    }

    const device = new escpos.Network(printerConfig.ipAddress, 9100);
    const printer = new escpos.Printer(device);

    return new Promise((resolve, reject) => {
        device.open((error: Error | null) => {
            if (error) {
                console.error('Failed to open device:', error);
                return reject(error);
            }

            try {
                printer
                    .font('a')
                    .align('ct')
                    .style('bu')
                    .size(2, 2)
                    .text('Test Print')
                    .size(1, 1)
                    .text('from Vendetta POS')
                    .text(`Printer: ${printerConfig.name}`)
                    .text(`Type: ${printerConfig.type}`)
                    .text(`IP: ${printerConfig.ipAddress}`)
                    .text(`Sent at: ${new Date().toLocaleString()}`)
                    .feed(3)
                    .cut()
                    .close(() => {
                        console.log('Print job sent and printer closed.');
                        resolve();
                    });
            } catch (e) {
                console.error('Error during printing commands:', e);
                reject(e);
            }
        });
    });
}
