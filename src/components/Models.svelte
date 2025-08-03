<script lang="ts">
  import * as Select from "$lib/components/ui/select/index";
  import { models } from "$lib/utils/models";
  import Input from "$lib/components/ui/input/input.svelte";
  import { _ } from "svelte-i18n";

  export let selectedModel: string;
  let searchTerm = "";

  $: filteredModels = models.filter((model) =>
    model.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!selectedModel && models.length > 0) {
    selectedModel = models[0].id;
  }
</script>

<Select.Root type="single" bind:value={selectedModel}>
    <Select.Trigger class="w-[180px]">
        {selectedModel ? (selectedModel.length > 15 ? selectedModel.slice(0, 15) + "..." : selectedModel) : $_("models.selectModel")}
    </Select.Trigger>
  <Select.Content>
    <div class="p-2">
      <Input
        type="text"
        placeholder={$_("models.searchModel")}
        bind:value={searchTerm}
        oninput={() => {}}
      />
    </div>

    {#each filteredModels as model}
      <Select.Item value={model.id}>{model.id}</Select.Item>
    {/each}
  </Select.Content>
</Select.Root>
