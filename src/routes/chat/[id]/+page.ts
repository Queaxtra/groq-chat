import { Database } from '../../../lib/db/chat';
import { error } from '@sveltejs/kit';

export const load = async ({ params }) => {
  const db = new Database();
  await db.init();

  const chat = await db.getChat(params.id);

  if (!chat) {
    throw error(404);
  }

  return {
    messages: chat.messages
  };
};
