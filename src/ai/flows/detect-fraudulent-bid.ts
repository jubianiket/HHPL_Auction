'use server';

/**
 * @fileOverview Detects potentially fraudulent bids by identifying anomalies in bidding patterns.
 *
 * - detectFraudulentBid - A function that detects fraudulent bids.
 * - FraudulentBidInput - The input type for the detectFraudulentBid function.
 * - FraudulentBidOutput - The return type for the detectFraudulentBid function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FraudulentBidInputSchema = z.object({
  bidHistory: z.array(
    z.object({
      teamId: z.string().describe('The ID of the team placing the bid.'),
      amount: z.number().describe('The bid amount.'),
      timestamp: z.number().describe('The timestamp of the bid.'),
    })
  ).describe('The bidding history for a specific auction item.'),
  currentBid: z.number().describe('The current highest bid amount.'),
  teamBudget: z.number().describe('The remaining budget of the team placing the bid.'),
  minIncrement: z.number().describe('The minimum bid increment allowed.'),
});
export type FraudulentBidInput = z.infer<typeof FraudulentBidInputSchema>;

const FraudulentBidOutputSchema = z.object({
  isFraudulent: z.boolean().describe('Whether the bid is potentially fraudulent.'),
  reason: z.string().describe('The reason why the bid is considered potentially fraudulent.'),
});
export type FraudulentBidOutput = z.infer<typeof FraudulentBidOutputSchema>;

export async function detectFraudulentBid(input: FraudulentBidInput): Promise<FraudulentBidOutput> {
  return detectFraudulentBidFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectFraudulentBidPrompt',
  input: {schema: FraudulentBidInputSchema},
  output: {schema: FraudulentBidOutputSchema},
  prompt: `You are an expert in detecting fraudulent activities in online auctions. Analyze the bidding history and current bid to determine if the latest bid is potentially fraudulent.

Bidding History:
{{#each bidHistory}}
  Team ID: {{teamId}}, Amount: {{amount}}, Timestamp: {{timestamp}}
{{/each}}

Current Bid: {{currentBid}}
Team Budget: {{teamBudget}}
Minimum Increment: {{minIncrement}}

Consider the following factors:
- Sudden large bids compared to the bidding history.
- Bids that exceed the team's remaining budget.
- Bids that do not follow the minimum increment rule.
- Suspiciously timed bids.

Based on your analysis, determine if the bid is fraudulent and provide a reason.

Output in JSON format:
{ 
  "isFraudulent": true/false,
  "reason": "Reason for the determination"
}

Ensure that the output can be parsed by JSON.parse. Adhere to the schema defined in the output schema.
`,
});

const detectFraudulentBidFlow = ai.defineFlow(
  {
    name: 'detectFraudulentBidFlow',
    inputSchema: FraudulentBidInputSchema,
    outputSchema: FraudulentBidOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
