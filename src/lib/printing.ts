
'use server';

import type { Printer } from './types';
import { Network, ThermalPrinter } from 'escpos-network';
import escpos from 'escpos';

// Promisify the escpos printer functions
const p = (printer: escpos.Printer) => {
    const originalFn = printer.flush.bind(printer);
    return () => new Promise<void>((resolve, reject) => {
        originalFn((err) => {
            if (err) reject(err);
            else resolve();
        });
    });
};

/**
 * Sends a test print job to a specified ESC/POS network printer.
 * @param printer The printer to send the test print to.
 * @returns A promise that resolves with a success message or rejects with an error.
 */
export async function sendTestPrint(printer: Printer): Promise<string> {
  console.log('Attempting to send test print to:', printer);

  if (printer.connectionType !== 'network' || !printer.ipAddress) {
    throw new Error('This function only supports network printers with a valid IP address.');
  }

  const device = new Network(printer.ipAddress);
  const escposPrinter = new ThermalPrinter(device);

  return new Promise((resolve, reject) => {
      device.open(async (error) => {
        if (error) {
            console.error('Error opening network connection:', error);
            reject(new Error(`Failed to connect to printer at ${printer.ipAddress}. Make sure it's online and accessible.`));
            return;
        }

        try {
            escposPrinter
                .font('a')
                .align('ct')
                .style('bu')
                .size(1, 1)
                .text('Test Print')
                .text('----------------')
                .align('lt')
                .text(`Printer: ${printer.name}`)
                .text(`IP: ${printer.ipAddress}`)
                .text(`Type: ${printer.type}`)
                .text('This is a test print from Vendetta POS.')
                .qrimage('https://www.google.com', { type: 'qrcode', size: 6 })
                .feed(3)
                .cut();
            
            await new Promise<void>((res, rej) => {
                escposPrinter.execute((err) => {
                    if (err) {
                        rej(err);
                    } else {
                        res();
                    }
                })
            });

            console.log(`Test print successfully sent to ${printer.name}`);
            resolve(`Test page sent to ${printer.name}.`);
        } catch (e) {
            console.error('Error sending commands to printer:', e);
            reject(new Error('An error occurred while sending data to the printer.'));
        } finally {
            device.close();
        }
    });
  });
}
