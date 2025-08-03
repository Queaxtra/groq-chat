import { getKey } from '$lib/stores/key';

export const chat = async function(messages: Array<{ role: string; content: string }>, model: string) {
  const key = getKey();

  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: messages,
      key: key,
      model: model
    })
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`API request failed: ${error}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}
