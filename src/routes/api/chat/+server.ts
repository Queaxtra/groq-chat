import { Groq } from "groq-sdk";
import { json } from '@sveltejs/kit';

export const POST = async ({ request }) => {
  const { messages, key, model } = await request.json();

  if (!key) {
    return json({ error: 'API key is missing' }, { status: 400 });
  }

  if (!messages) {
    return json({ error: 'Messages are missing' }, { status: 400 });
  }

  const groq = new Groq({
    apiKey: key
  });

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      "model": model,
      "temperature": 0.7,
      "max_tokens": 1024,
      "top_p": 1,
      "stream": false,
      "stop": null
    });

    return json(chatCompletion);
  } catch (e) {
    const error = e as Error;
    return json({ error: error.message }, { status: 500 });
  }
};
