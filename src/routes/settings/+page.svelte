<script lang="ts">
  import Navbar from "../../components/Navbar.svelte";
  import Footer from "../../components/Footer.svelte";
  import * as Card from "$lib/components/ui/card/index";
  import { Input } from "$lib/components/ui/input/index";
  import Button from "$lib/components/ui/button/button.svelte";
  import { setKey, deleteKey, groqKey } from "$lib/stores/key";
  import { setLanguage, getLanguage, deleteLanguage } from "$lib/stores/language";
  import { languages } from "$lib/utils/languages";
  import * as Select from "$lib/components/ui/select/index";
  import { _ } from "svelte-i18n";

  let keyResult: string = "";
  let languageResult: string = "";
  let selectedLanguage: string | null = getLanguage();

  async function saveKey(key: string) {
    if (!key) {
      keyResult = "settings.errors.key.empty";
      setTimeout(() => {
        keyResult = "";
      }, 2000);
      return;
    }

    try {
      setKey(key);
      keyResult = "settings.erros.key.success";
      setTimeout(() => {
        keyResult = "";
      }, 2000);
    } catch (e: any) {
      keyResult = e.message;
      setTimeout(() => {
        keyResult = "";
      }, 2000);
    }
  }

  function handleDelete() {
    deleteKey();
    keyResult = "settings.success.key.deleted";
    setTimeout(() => {
      keyResult = "";
    }, 2000);
  }

  function saveLanguage(language: string) {
    setLanguage(language);
    languageResult = "settings.errors.language.success";
    setTimeout(() => {
      languageResult = "";
    }, 2000);
  }

  function clearLanguage() {
    deleteLanguage();
    languageResult = "settings.errors.language.delete";
    setTimeout(() => {
      languageResult = "";
    }, 2000);
  }
</script>

<Navbar buttonText={$_("settings.button")} buttonHref="/" />

<section class="w-full min-h-screen px-5 md:px-10 flex flex-col">
    <div class="py-10 space-y-2">
        <h1 class="text-2xl md:text-3xl font-semibold">{$_("settings.title")}</h1>
        <p class="text-sm md:text-base">{$_("settings.description")}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Settings Card -->
        <Card.Root>
            <Card.Header>
                <Card.Title>{$_("settings.cards.key.title")}</Card.Title>
                <Card.Description>{$_("settings.cards.key.description")}</Card.Description>
            </Card.Header>
            <Card.Content>
                <Input bind:value={$groqKey} placeholder={$_("settings.cards.key.inputPlaceholder")} />
                {#if keyResult}
                    <p class="text-sm mt-4 opacity-50">{$_(keyResult)}</p>
                {/if}
            </Card.Content>
            <Card.Footer class="grid grid-cols-1 md:grid-cols-2 gap-2">
                <Button onclick={() => saveKey($groqKey)} disabled={!$groqKey}>{$_("settings.cards.key.buttons.save")}</Button>
                <Button onclick={handleDelete} variant="outline" disabled={!$groqKey}>{$_("settings.cards.key.buttons.clear")}</Button>
            </Card.Footer>
        </Card.Root>

        <!-- Language Card -->
        <Card.Root>
            <Card.Header>
                <Card.Title>{$_("settings.cards.language.title")}</Card.Title>
                <Card.Description>{$_("settings.cards.language.description")}</Card.Description>
            </Card.Header>
            <Card.Content>
                <Select.Root type="single" bind:value={selectedLanguage!}>
                    <Select.Trigger class="w-full bg-input">
                        {selectedLanguage ? selectedLanguage : $_("settings.cards.language.placeholder")}
                    </Select.Trigger>
                    <Select.Content>
                        {#each languages as lang}
                            <Select.Item value={lang}>{lang}</Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>
                {#if languageResult}
                    <p class="text-sm mt-4 opacity-50">{$_(languageResult)}</p>
                {/if}
            </Card.Content>
            <Card.Footer class="grid grid-cols-1 md:grid-cols-2 gap-2">
                <Button onclick={() => saveLanguage(selectedLanguage!)} disabled={!selectedLanguage}>{$_("settings.cards.language.buttons.save")}</Button>
                <Button onclick={clearLanguage} variant="outline" disabled={!selectedLanguage}>{$_("settings.cards.language.buttons.clear")}</Button>
            </Card.Footer>
        </Card.Root>
    </div>
</section>

<Footer />
