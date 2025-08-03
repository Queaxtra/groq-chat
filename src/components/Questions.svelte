<script lang="ts">
	import Button from '$lib/components/ui/button/button.svelte';
	import { questions } from '$lib/utils/questions';
	import { createEventDispatcher } from 'svelte';
	import { _ } from 'svelte-i18n';

	const dispatch = createEventDispatcher();
	const allQuestions: string[] = questions.map((q) => $_(q.question));

	function selectQuestion(question: string) {
		dispatch('selectQuestion', question);
	}
</script>

<div class="flex flex-wrap justify-center gap-2 py-4 sm:gap-4">
	{#each allQuestions as question}
		<Button variant="secondary" onclick={() => selectQuestion(question)}>
			{$_(question)}
		</Button>
	{/each}
</div>
