<script lang="ts">
  import Button from "$lib/components/ui/button/button.svelte";
  import { _ } from "svelte-i18n";

  export let buttonText = $_("navbar.buttons.settings");
  export let buttonHref = "/settings";
</script>

<nav class="w-full h-14 border-b flex items-center px-5 md:px-10">
    <div class="mr-auto">
        <a href="/">
            <!-- svelte-ignore a11y_missing_attribute -->
            <img class="w-16" src="https://unpkg.com/@lobehub/icons-static-png@latest/dark/groq-text.png" />
        </a>
    </div>
    <div class="ml-auto flex items-center gap-2">
        <Button variant="secondary" href="/histories">{$_("navbar.buttons.history")}</Button>
        <Button variant="secondary" href={buttonHref}>{buttonText}</Button>
    </div>
</nav>
