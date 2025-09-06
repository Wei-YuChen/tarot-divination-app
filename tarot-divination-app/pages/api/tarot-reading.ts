import { NextApiRequest, NextApiResponse } from 'next';
import { TarotAI } from '../lib/services';

const tarotAI = new TarotAI(process.env.OPENAI_API_KEY || '');

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { cards, question } = req.body;

    if (!cards || !Array.isArray(cards) || cards.length !== 3) {
      return res.status(400).json({ error: 'Invalid cards data' });
    }

    const reading = await tarotAI.generateTarotReading(cards, question);

    res.status(200).json({ reading });
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
