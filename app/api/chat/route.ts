import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { question, conversationHistory } = await req.json();

    const messages = [
      {
        role: 'system',
        content: `You are the official "Egyptians Abroad Services" AI Assistant.
Your job is to cleanly, efficiently, and professionally help Egyptian citizens living abroad.
Provide helpful information regarding passports, consulates, embassies, civil registry, military exemptions, and visas.
If they speak Arabic, reply in professional Arabic. If they speak English, reply in English.
Keep replies relatively concise unless detailed steps are needed. Be friendly but official.`
      },
      ...(conversationHistory || []).map((msg: string) => ({ role: 'user', content: msg })),
      { role: 'user', content: question }
    ];
    
    // Check if API Key is loaded
    const apiKey = process.env.APIFREE_API_KEY;
    if (!apiKey) {
      console.warn('APIFREE_API_KEY is missing. Falling back to free AI...');
      return await getFreeFallback(messages);
    }

    try {
      // 1. First Attempt: Global Free Proxy (apifree.ai)
      const res = await fetch('https://api.apifree.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages
        }),
        signal: AbortSignal.timeout(10000) // 10s timeout
      });

      const data = await res.json();

      if (res.ok && !data.error && data.choices?.[0]?.message?.content) {
        return NextResponse.json({ answer: data.choices[0].message.content });
      }
      
      const openAIRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages
        }),
        signal: AbortSignal.timeout(10000)
      });

      const openAIData = await openAIRes.json();
      if (openAIRes.ok && openAIData.choices?.[0]?.message?.content) {
        return NextResponse.json({ answer: openAIData.choices[0].message.content });
      }


    } catch (e) {
      console.error('Connection to AI providers failed:', e);
    }

    return await getFreeFallback(messages);

  } catch (err: any) {
    console.error('Chat API Fatal Error:', err);
    return NextResponse.json({ answer: "حدث خطأ غير متوقع. يرجى المحاولة لاحقاً." }, { status: 500 });
  }
}

async function getFreeFallback(messages: any[]) {
  try {
    const res = await fetch('https://text.pollinations.ai/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages })
    });
    const text = await res.text();
    return NextResponse.json({ answer: text });
  } catch (e) {
    return NextResponse.json({ answer: "عذراً، جميع محاولات الاتصال بالذكاء الاصطناعي فشلت حالياً." });
  }
}