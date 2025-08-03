<script lang="ts">
  import Navbar from "../../components/Navbar.svelte";
  import Footer from "../../components/Footer.svelte";
  import * as Card from "$lib/components/ui/card/index";
  import Button from "$lib/components/ui/button/button.svelte";
  import { Database } from "$lib/db/chat";
  import type { ChatHistory } from "$lib/db/chat";
  import { onMount } from "svelte";
  import { _ } from "svelte-i18n";

  let chats: ChatHistory[] = [];
  const db = new Database();
  let copied = false;

  onMount(async () => {
    await db.init();
    chats = await db.getChats();
  });

  async function deleteChat(chatId: string) {
    await db.deleteChat(chatId);
    chats = chats.filter((chat) => chat.id !== chatId);
  }

  async function clearAllChats() {
    await db.clearAllChats();
    chats = [];
  }

  async function shareChat(chatId: string) {
    const url = `${window.location.origin}/chat/${chatId}`;
    await navigator.clipboard.writeText(url);
    copied = true;
    setTimeout(() => { copied = false; }, 2000);
  }
</script>

<Navbar buttonText={$_("histories.buttons.home")} buttonHref="/" />

<section class="w-full min-h-screen px-5 md:px-10 flex flex-col">
    <div class="py-10 flex flex-col gap-4 md:flex-row md:items-center">
        <div class="space-y-2">
            <h1 class="text-2xl md:text-3xl font-semibold">{$_("histories.title")}</h1>
            <p class="text-sm md:text-base">{$_("histories.description")}</p>
        </div>
        <div class="md:ml-auto">
            <Button onclick={clearAllChats} variant="destructive" disabled={chats.length === 0} class="w-full md:w-auto mt-4 md:mt-0">{$_("histories.buttons.clearAll")}</Button>
        </div>
    </div>

    {#if chats.length === 0}
        <div class="flex flex-col items-center justify-center py-10 opacity-20">
            <p class="text-lg md:text-xl font-semibold">{$_("histories.noHistory.title")}</p>
            <p class="text-sm md:text-base">{$_("histories.noHistory.description")}</p>
        </div>
    {/if}

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        {#each chats as chat (chat.id)}
            <Card.Root>
                <Card.Header>
                    <Card.Title class="truncate">{chat.title}</Card.Title>
                    <Card.Description class="truncate">{chat.lastMessage}</Card.Description>
                </Card.Header>
                <Card.Footer class="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <Button href={`/chat/${chat.id}`} variant="outline">{$_("histories.buttons.view")}</Button>
                    <Button variant="outline" onclick={() => shareChat(chat.id)}>{copied ? $_("histories.buttons.copied") : $_("histories.buttons.share")}</Button>
                    <Button variant="destructive" onclick={() => deleteChat(chat.id)}>{$_("histories.buttons.delete")}</Button>
                </Card.Footer>
            </Card.Root>
        {/each}
    </div>
</section>

<Footer />
