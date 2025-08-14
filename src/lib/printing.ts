
'use server';

import type { Printer } from './types';

// Use dynamic imports to handle CommonJS modules in an ES module environment
const escpos = require('escpos');
const escposNetwork = require('escpos-network');


/**
 * Sends a test print job to a specified ESC/POS network printer.
 * @param printer The printer to send the test print to.
 * @returns A promise that resolves with a success message or rejects with an error.
 */
export async function sendTestPrint(printerDef: Printer): Promise<string> {
  console.log('Attempting to send test print to:', printerDef);

  if (printerDef.connectionType !== 'network' && printerDef.connectionType !== 'opos') {
       console.log(`Simulating test print for ${printerDef.connectionType} printer: ${printerDef.name}`);
       return `Test print simulated for non-network printer "${printerDef.name}".`;
  }
  
  if (!printerDef.ipAddress) {
      throw new Error('This function only supports network or OPOS printers with a valid IP address.');
  }

  // Correctly instantiate from the imported modules
  const NetworkDevice = escposNetwork;
  const ThermalPrinter = escpos.Printer;
  
  const networkDevice = new NetworkDevice(printerDef.ipAddress);
  const escposPrinter = new ThermalPrinter(networkDevice);

  return new Promise((resolve, reject) => {
      networkDevice.open(async (error: any) => {
        if (error) {
            console.error('Error opening network connection:', error);
            reject(new Error(`Failed to connect to printer at ${printerDef.ipAddress}. Make sure it's online and accessible.`));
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
                .text(`Printer: ${printerDef.name}`)
                .text(`IP: ${printerDef.ipAddress}`)
                .text(`Type: ${printerDef.type}`)
                .text(`Connection: ${printerDef.connectionType}`)
                .text('This is a test print from Vendetta POS.')
                .qrimage('https://www.google.com', { type: 'qrcode', size: 6 })
                .feed(3)
                .cut();
            
            await new Promise<void>((res, rej) => {
                escposPrinter.execute((err: any) => {
                    if (err) {
                        rej(err);
                    } else {
                        res();
                    }
                })
            });

            console.log(`Test print successfully sent to ${printerDef.name}`);
            resolve(`Test page sent to ${printerDef.name}.`);
        } catch (e) {
            console.error('Error sending commands to printer:', e);
            reject(new Error('An unexpected response was received from the server'));
        } finally {
            networkDevice.close();
        }
    });
  });
}
