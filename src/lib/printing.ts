
'use server';

import type { Printer } from './types';

// These libraries are for Node.js and will run on the server.
const escpos = require('escpos');
const escposNetwork = require('escpos-network');

/**
 * Sends a test print job to a specified ESC/POS network printer.
 * @param printerDef The printer to send the test print to.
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

  const device = new escposNetwork(printerDef.ipAddress);
  const printer = new escpos.Printer(device);

  return new Promise((resolve, reject) => {
    device.open((error: any) => {
      if (error) {
        console.error('Printer connection error:', error);
        reject(new Error(`Failed to connect to printer at ${printerDef.ipAddress}. Make sure it's online and the IP is correct.`));
        return;
      }
      
      // Printer is open, chaining commands
      printer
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
        .qrimage('https://firebase.google.com/products/studio', { type: 'qrcode', size: 6 }, (err: any) => {
          if (err) console.error('QR code generation error:', err);
        })
        .feed(3)
        .cut()
        .close((closeError: any) => {
            if (closeError) {
                console.error('Error closing printer connection:', closeError);
                // Still try to resolve as the print might have gone through
                resolve(`Test page may have been sent to ${printerDef.name}, but there was an error closing the connection.`);
            } else {
                console.log(`Test print successfully sent to ${printerDef.name}`);
                resolve(`Test page sent to ${printerDef.name}.`);
            }
        });
    });
  });
}
