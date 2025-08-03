<script lang="ts">
  import { Textarea } from '$lib/components/ui/textarea/index.js';
  import { chat } from '$lib/chat/main';
  import { randomMessages } from '$lib/utils/messages';
  import { Database } from '$lib/db/chat';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import Questions from './Questions.svelte';
  import { markdown } from '$lib/utils/markdown';
  import Models from './Models.svelte';
  import { _ } from 'svelte-i18n';

  const db = new Database();
  let prompt = "";
  export let messages: Array<{ role: string; content: string }> = [];
  let randomMessage = randomMessages[Math.floor(Math.random() * randomMessages.length)];
  let copied = false;
  let selectedModel: string;
  let messagesEndRef: HTMLDivElement;

  async function sendMessage(message: string) {
    if (!message.trim()) return;

    const newMessages = [...messages, { role: 'user', content: message }];
	messages = newMessages;

	const currentPrompt = prompt;
	prompt = '';

	const aiResponse = await chat(newMessages.map(m => ({ role: m.role, content: m.content })), selectedModel);
	messages = [...newMessages, { role: 'assistant', content: aiResponse }];

	const chatId = $page?.params?.id || db.generateChatId();
	await db.init();
	await db.saveChat({
		id: chatId,
		title: db.generateChatTitle(messages),
		messages: messages,
		timestamp: Date.now(),
		lastMessage: aiResponse
	});

	messagesEndRef.scrollIntoView({ behavior: 'smooth' });

	if (!$page?.params?.id) {
		goto(`/chat/${chatId}`);
	}
  }

  async function copyMessage(message: string) {
    try {
      await navigator.clipboard.writeText(message);
      copied = true;
      setTimeout(() => copied = false, 2000);
    } catch (error) {
      console.error($_("chat.errors.copyFailed"), error);
      copied = false;
    }
  }
</script>

<div class="flex flex-col h-[calc(100vh-4rem)]">
    {#if messages.length === 0}
        <div class="flex items-center justify-center text-center p-4 md:p-6 flex-1 h-full flex-col opacity-50">
            <h1 class="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2">{$_(randomMessage.title)}</h1>
            <p class="text-base sm:text-lg">{$_(randomMessage.content)}</p>
        </div>
    {/if}

	<div class="flex-1 overflow-y-auto p-4 md:p-6">
		<div class="flex flex-col gap-4">
			{#each messages as message}
				<div class="flex items-start gap-4 text-sm">
					{#if message.role === 'assistant'}
						<div class="flex flex-col items-start">
							<div class="bg-secondary rounded-r-md rounded-bl-md p-3 max-w-[100%]">
								{#if message.content.includes('<think>') && message.content.includes('</think>')}
									{@html markdown(message.content.split('<think>')[0])}
									<details class="p-2 bg-input border border-white/5 rounded-lg mb-2">
									<summary class="cursor-pointer text-sm font-semibold">{$_('chat.thinkingProcess')}</summary>
										<div class="mt-2 text-xs">
											{@html markdown(message.content.split('<think>')[1].split('</think>')[0])}
										</div>
									</details>
									{@html markdown(message.content.split('</think>')[1])}
								{:else}
									{@html markdown(message.content)}
								{/if}
							</div>
							<div class="mt-2">
			                    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
			                    <!-- svelte-ignore a11y_click_events_have_key_events -->
			                    <p on:click={() => copyMessage(message.content)}><i class="ri-{copied ? 'check' : 'clipboard'}-line bg-secondary p-2 rounded-md text-xs hover:cursor-pointer border border-white/5"></i></p>
							</div>
						</div>
					{/if}
					{#if message.role === 'user'}
						<div class="flex-1"></div>
						<div class="bg-primary rounded-l-md rounded-br-md p-3 max-w-[75%] border">
							{@html markdown(message.content)}
						</div>
					{/if}
				</div>
			{/each}
			<div bind:this={messagesEndRef}></div>
		</div>
	</div>

	<div class="p-4 md:p-6">
		{#if messages.length === 0}
			<Questions on:selectQuestion={(e) => sendMessage(e.detail)} />
		{/if}
		<div class="flex flex-col space-y-4">
			<Textarea
				bind:value={prompt}
				placeholder={$_('chat.textareaPlaceholder')}
				class="pr-20 text-base resize-none"
				onkeydown={(e) => {
					if (e.key === 'Enter' && !e.shiftKey) {
						e.preventDefault();
						sendMessage(prompt);
					}
				}}
			/>

            <Models bind:selectedModel={selectedModel} />
		</div>
	</div>
</div>
