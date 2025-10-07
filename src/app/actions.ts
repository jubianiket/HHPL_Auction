
"use server";

import { suggestBidIncrement, SuggestBidIncrementInput } from "@/ai/flows/suggest-bid-increment";
import { detectFraudulentBid, FraudulentBidInput } from "@/ai/flows/detect-fraudulent-bid";

export async function getAISuggestion(input: SuggestBidIncrementInput) {
  const result = await suggestBidIncrement(input);
  return result;
}

export async function checkForFraud(input: FraudulentBidInput) {
  const result = await detectFraudulentBid(input);
  return result;
}
