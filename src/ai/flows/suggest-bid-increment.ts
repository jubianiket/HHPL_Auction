'use server';

/**
 * @fileOverview A flow for suggesting bid increments based on player category and base price.
 *
 * - suggestBidIncrement - A function that suggests bid increments.
 * - SuggestBidIncrementInput - The input type for the suggestBidIncrement function.
 * - SuggestBidIncrementOutput - The return type for the suggestBidIncrement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBidIncrementInputSchema = z.object({
  category: z.string().describe('The category of the player being auctioned.'),
  basePrice: z.number().describe('The base price of the player being auctioned.'),
  currentBid: z.number().optional().describe('The current bid amount, if any.'),
});
export type SuggestBidIncrementInput = z.infer<typeof SuggestBidIncrementInputSchema>;

const SuggestBidIncrementOutputSchema = z.object({
  suggestedIncrement: z.number().describe('The suggested bid increment amount.'),
  reason: z.string().describe('The reasoning behind the suggested increment.'),
});
export type SuggestBidIncrementOutput = z.infer<typeof SuggestBidIncrementOutputSchema>;

export async function suggestBidIncrement(input: SuggestBidIncrementInput): Promise<SuggestBidIncrementOutput> {
  return suggestBidIncrementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBidIncrementPrompt',
  input: {schema: SuggestBidIncrementInputSchema},
  output: {schema: SuggestBidIncrementOutputSchema},
  prompt: `You are an expert cricket auction strategist. Your task is to suggest an optimal bid increment for a player being auctioned, considering their category and base price.

  Here are some general guidelines:
  - For players with a lower base price (e.g., under ₹200,000), suggest smaller increments (e.g., ₹10,000 - ₹20,000).
  - For players with a higher base price (e.g., over ₹500,000), suggest larger increments (e.g., ₹50,000 - ₹100,000).
  - If there is already a current bid, consider suggesting an increment that is slightly higher than the minimum increment for the category, to encourage competitive bidding.
  - Categories can influence increment suggestions as well.

  Provide a brief reason for your suggestion.

  Category: {{{category}}}
  Base Price: ₹{{{basePrice}}}
  {{#if currentBid}}
  Current Bid: ₹{{{currentBid}}}
  {{/if}}
  `,
});

const suggestBidIncrementFlow = ai.defineFlow(
  {
    name: 'suggestBidIncrementFlow',
    inputSchema: SuggestBidIncrementInputSchema,
    outputSchema: SuggestBidIncrementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
