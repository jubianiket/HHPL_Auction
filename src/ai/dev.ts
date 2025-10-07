import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-bid-increment.ts';
import '@/ai/flows/detect-fraudulent-bid.ts';