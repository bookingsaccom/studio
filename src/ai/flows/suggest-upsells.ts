// This is a server-side file!
'use server';

/**
 * @fileOverview A suggested upsells AI agent.
 *
 * - suggestUpsells - A function that suggests upsells or add-ons based on the current order.
 * - SuggestUpsellsInput - The input type for the suggestUpsells function.
 * - SuggestUpsellsOutput - The return type for the suggestUpsells function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestUpsellsInputSchema = z.object({
  orderItems: z
    .array(z.string())
    .describe('A list of items currently in the order.'),
  menuItems: z
    .array(z.string())
    .describe('A list of available menu items with descriptions.'),
});
export type SuggestUpsellsInput = z.infer<typeof SuggestUpsellsInputSchema>;

const SuggestUpsellsOutputSchema = z.object({
  suggestedUpsells: z
    .array(z.string())
    .describe('A list of suggested upsells or add-ons.'),
});
export type SuggestUpsellsOutput = z.infer<typeof SuggestUpsellsOutputSchema>;

export async function suggestUpsells(input: SuggestUpsellsInput): Promise<SuggestUpsellsOutput> {
  return suggestUpsellsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestUpsellsPrompt',
  input: {schema: SuggestUpsellsInputSchema},
  output: {schema: SuggestUpsellsOutputSchema},
  prompt: `You are a helpful assistant for a restaurant ordering system. Based on the customer's current order, suggest relevant upsells or add-ons from the menu.

Current Order:
{{#each orderItems}}- {{this}}\n{{/each}}

Available Menu Items:
{{#each menuItems}}- {{this}}\n{{/each}}

Suggest a few items that would complement their order or enhance their meal. Only suggest items that are on the menu.
`, // Updated Handlebars syntax to iterate through arrays
});

const suggestUpsellsFlow = ai.defineFlow(
  {
    name: 'suggestUpsellsFlow',
    inputSchema: SuggestUpsellsInputSchema,
    outputSchema: SuggestUpsellsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
